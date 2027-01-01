'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import emailjs from '@emailjs/browser';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { email, resumeUrl, socialLinks } from '@/lib/data';
import { CopyEmail } from '../common/CopyEmail';
import { Section } from '../common/Section';
import { DataField } from './DataField';

const formSchema = z.object({
  name: z.string().trim().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().trim().email({
    message: 'Please enter a valid email address.',
  }),
  message: z.string().trim().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
});


type Message = z.infer<typeof formSchema>;

// EmailJS sends each message to Steffin's Gmail. These IDs are made to be public.
const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

// Without the IDs, the message opens in the visitor's own email app instead of being lost.
function openEmailApp({ name, email: from, message }: Message) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}

function RequiredLabel({ children }: { children: string }) {
  return (
    <FormLabel>
      {children}
      <span aria-hidden="true" className="ml-1 text-destructive">*</span>
    </FormLabel>
  );
}

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<Message>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: Message, event?: React.BaseSyntheticEvent) {
    // Hidden from people. Only automated spam ticks it.
    if (new FormData(event?.target).has('botcheck')) return;
    if (!serviceId || !templateId || !publicKey) {
      openEmailApp(values);
      return;
    }
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          // The template reads name and email. Reply-To lets a reply go to the sender.
          name: values.name,
          email: values.email,
          from_name: values.name,
          from_email: values.email,
          reply_to: values.email,
          title: `Portfolio message from ${values.name}`,
          to_name: 'Steffin Thomas',
          // The sender is also in the text, so it is never lost if the template changes.
          message: `${values.message}\n\nFrom: ${values.name} (${values.email})`,
        },
        publicKey
      );
      toast({
        title: 'Message sent',
        description: 'Thank you for your message. You will get a reply soon.',
      });
      form.reset();
    } catch (error) {
      console.error('Contact form error:', error);
      toast({
        title: 'Message not sent',
        description: `Please try again, or send an email to ${email}.`,
        variant: 'destructive',
      });
    }
  }

  return (
    <Section
      id="contact"
      title="Let's talk"
      intro="Have a role, a project or a data challenge in mind? Send a message."
      backdrop={<DataField className="finale-fade" />}
    >
      <div className="mb-14 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a href={`mailto:${email}`} className="break-all text-[clamp(1.25rem,2.2vw,1.875rem)] font-bold leading-tight tracking-tight transition-colors [font-stretch:112%] hover:text-primary">
          {email}
        </a>
        <CopyEmail email={email} />
      </div>
      <div className="grid gap-12 md:grid-cols-[1fr_18rem]">
        <Form {...form}>
          <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Fields marked <span className="text-destructive">*</span> are required.
            </p>
            <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>Name</RequiredLabel>
                    <FormControl>
                      <Input aria-required autoComplete="name" className="bg-card" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <RequiredLabel>Email</RequiredLabel>
                    <FormControl>
                      <Input aria-required type="email" autoComplete="email" className="bg-card" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <RequiredLabel>Message</RequiredLabel>
                  <FormControl>
                    <Textarea aria-required className="min-h-[140px] bg-card" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="rounded-full text-base font-semibold" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send message'}
            </Button>
          </form>
        </Form>
        <div>
          <h3 className="font-semibold">Online profiles</h3>
          <ul className="mt-3 space-y-1">
            {[{ name: 'CV', url: resumeUrl }, ...socialLinks].map((link) => (
              <li key={link.name}>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-link inline-block py-1">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
