'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { contactFormSchema, serviceOptions, type ContactFormData } from '@/lib/contact-form'
import { sendEmail, validateEmailJSConfig, initEmailJS, createTemplateParams } from '@/lib/emailjs'

interface ContactFormProps {
  className?: string
  hideHeader?: boolean
}

const ContactForm = ({ className, hideHeader = false }: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [rateLimitMessage, setRateLimitMessage] = useState<string>('')

  // Initialize EmailJS on component mount (only in development or when needed)
  useEffect(() => {
    // Only initialize if public key exists to avoid console errors
    if (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      initEmailJS()
    }
    // Track form start time for validation
    sessionStorage.setItem('form_start_time', Date.now().toString())
  }, [])

  // Rate limiting configuration
  const RATE_LIMIT_CONFIG = {
    maxAttempts: 3,        // Maximum attempts per window
    windowMs: 5 * 60 * 1000, // 5 minutes in milliseconds
    storageKey: 'contact_form_attempts'
  }

  // Check rate limiting
  const checkRateLimit = (): { allowed: boolean; message: string; timeLeft?: number } => {
    const now = Date.now()
    const attempts = JSON.parse(localStorage.getItem(RATE_LIMIT_CONFIG.storageKey) || '[]')
    
    // Filter attempts within the time window
    const recentAttempts = attempts.filter((timestamp: number) => 
      now - timestamp < RATE_LIMIT_CONFIG.windowMs
    )
    
    if (recentAttempts.length >= RATE_LIMIT_CONFIG.maxAttempts) {
      const oldestAttempt = Math.min(...recentAttempts)
      const timeLeft = Math.ceil((oldestAttempt + RATE_LIMIT_CONFIG.windowMs - now) / 1000 / 60)
      return {
        allowed: false,
        message: `Too many attempts. Please wait ${timeLeft} minute(s) before trying again.`,
        timeLeft
      }
    }
    
    return { allowed: true, message: '' }
  }

  // Record submission attempt
  const recordAttempt = () => {
    const now = Date.now()
    const attempts = JSON.parse(localStorage.getItem(RATE_LIMIT_CONFIG.storageKey) || '[]')
    attempts.push(now)
    localStorage.setItem(RATE_LIMIT_CONFIG.storageKey, JSON.stringify(attempts))
  }

  // Additional client-side validation
  const validateFormData = (data: ContactFormData): boolean => {
    // Check for suspicious patterns
    const suspiciousPatterns = [
      /<script/i, // Script tags
      /javascript:/i, // JavaScript URLs
      /on\w+\s*=/i, // Event handlers
      /data:text\/html/i, // Data URLs
      /vbscript:/i, // VBScript
      /expression\s*\(/i, // CSS expressions
    ]

    const allText = `${data.name} ${data.email} ${data.message}`.toLowerCase()
    
    // Check for suspicious content
    if (suspiciousPatterns.some(pattern => pattern.test(allText))) {
      console.log('Suspicious content detected')
      setRateLimitMessage('Invalid content detected. Please provide a genuine inquiry.')
      return false
    }

    // Check for excessive special characters (potential obfuscation)
    const specialCharCount = (data.message.match(/[^a-zA-Z0-9\s]/g) || []).length
    if (specialCharCount > data.message.length * 0.3) {
      console.log('Excessive special characters detected')
      setRateLimitMessage('Message contains too many special characters. Please provide a clear inquiry.')
      return false
    }

    // Check for rapid form filling (potential automation)
    const formStartTime = sessionStorage.getItem('form_start_time')
    if (formStartTime) {
      const timeSpent = Date.now() - parseInt(formStartTime)
      if (timeSpent < 5000) { // Less than 5 seconds
        console.log('Form filled too quickly - potential automation')
        setRateLimitMessage('Please take your time to provide a detailed inquiry.')
        return false
      }
    }

    return true
  }

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      service: '',
      message: ''
    }
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setRateLimitMessage('')

    try {
      // Rate limiting check
      const rateLimitCheck = checkRateLimit()
      if (!rateLimitCheck.allowed) {
        setRateLimitMessage(rateLimitCheck.message)
        setSubmitStatus('error')
        setIsSubmitting(false)
        return
      }

      // Honeypot validation - check if hidden field was filled (bot detection)
      const honeypotField = document.querySelector('input[name="website"]') as HTMLInputElement
      if (honeypotField && honeypotField.value) {
        console.log('Bot detected - honeypot field filled')
        setSubmitStatus('error')
        setIsSubmitting(false)
        return
      }

      // Additional client-side validation
      if (!validateFormData(data)) {
        setSubmitStatus('error')
        setIsSubmitting(false)
        return
      }

      // Validate EmailJS configuration
      if (!validateEmailJSConfig()) {
        throw new Error('EmailJS is not properly configured. Please contact me directly.')
      }

      // Prepare template parameters for EmailJS with dynamic variables
      const templateParams = createTemplateParams({
        name: data.name,
        email: data.email,
        service: data.service,
        message: data.message,
      })

      // Send email via EmailJS using the main template (sends inquiry to you)
      const result = await sendEmail(templateParams, 'contact')
      
      if (result.success) {
        // Record successful submission attempt for rate limiting
        recordAttempt()
        setSubmitStatus('success')
        form.reset()
      } else {
        // Handle error response
        const error = result.error
        let errorMessage = 'Failed to send email'
        
        if (error instanceof Error) {
          errorMessage = error.message
        } else if (error && typeof error === 'object' && 'message' in error) {
          errorMessage = String((error as { message: unknown }).message)
        } else if (typeof error === 'string') {
          errorMessage = error
        }
        
        throw new Error(errorMessage)
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={className}>
      {!hideHeader && (
        <div className="mb-8">
          <h3>
            Send a message
          </h3>
          <p className="mt-3 text-ink-2">
            Fill out the form and I’ll reply with a quote and next steps.
          </p>
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-x-(--gap-columns) gap-y-6 sm:grid-cols-2">
          {/* Honeypot Field - Hidden from users but visible to bots */}
          <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: 'none' }}
            />
          </div>

          {/* Name Field */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Name <span className="text-sm font-normal text-muted">(required)</span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your full name"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email Field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Email <span className="text-sm font-normal text-muted">(required)</span>
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Service Selection */}
          <FormField
            control={form.control}
            name="service"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>
                  Service Interest <span className="text-sm font-normal text-muted">(required)</span>
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="on-night">
                    {serviceOptions.map((option) => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Message Field */}
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>
                  Message <span className="text-sm font-normal text-muted">(required)</span>
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell me about your project, timeline, and any specific requirements…"
                    className="min-h-44 resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button type="submit" size="lg" disabled={isSubmitting} className="sm:col-span-2">
            {isSubmitting ? (
              <>
                <Loader2 className="keep-motion animate-spin" aria-hidden="true" />
                Sending Message…
              </>
            ) : (
              <>
                <Send aria-hidden="true" />
                Send Message
              </>
            )}
          </Button>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <div
              role="status"
              className="flex items-center gap-3 rounded-card bg-paper-2 p-4 text-ink sm:col-span-2"
            >
              <CheckCircle className="size-5 shrink-0 text-accent" aria-hidden="true" />
              <span>Message sent. I’ll get back to you soon.</span>
            </div>
          )}

          {submitStatus === 'error' && (
            <div
              role="status"
              className="flex items-center gap-3 rounded-card bg-paper-2 p-4 text-error sm:col-span-2"
            >
              <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
              <span>
                {rateLimitMessage || 'Failed to send message. Please try again or contact me directly.'}
              </span>
            </div>
          )}
        </form>
      </Form>

      {/* Additional Contact Info */}
      <div className="mt-6">
        <p className="text-sm text-ink-2">
          Prefer to email directly? Contact me at{' '}
          <a
            href="mailto:gabrieluwaila@gmail.com"
            className="text-ink underline hover:decoration-2 active:text-accent"
          >
            gabrieluwaila@gmail.com
          </a>
        </p>
      </div>
    </div>
  )
}

export default ContactForm
