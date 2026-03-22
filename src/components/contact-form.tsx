
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { submitContactForm } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="w-full bg-gradient-to-r from-primary to-yellow-400 hover:opacity-90 text-black font-bold py-3.5 rounded-lg shadow-lg transform transition hover:-translate-y-0.5 mt-4" type="submit" disabled={pending}>
        {pending ? 'Sending...' : 'Send Message'}
    </button>
  );
}

export default function ContactForm() {
  const initialState = { message: '', status: 'idle' as const };
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === 'success') {
      toast({
        title: 'Success!',
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.status === 'error') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  const inputClasses = "w-full rounded-md bg-white/5 border border-white/10 text-gray-200 py-3 px-4 placeholder-gray-500 text-sm transition-all ease-in-out focus:bg-white/10 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <>
        <h2 className="text-primary text-2xl font-serif mb-2">Send us a Message</h2>
        <p className="text-gray-400 text-sm mb-8">Have a question or a project in mind? We'd love to hear from you.</p>

        <form ref={formRef} action={formAction} className="space-y-6">
          <div>
            <Label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Full Name</Label>
            <Input id="name" name="name" placeholder="John Doe" required className={inputClasses} />
          </div>
          <div>
            <Label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email Address</Label>
            <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required className={inputClasses}/>
          </div>
          <div>
            <Label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">Subject</Label>
            <Input id="subject" name="subject" placeholder="e.g., Project Inquiry" required className={inputClasses}/>
          </div>
          <div>
            <Label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</Label>
            <Textarea id="message" name="message" placeholder="Your message..." required rows={4} className={`${inputClasses} resize-none`} />
          </div>
          <SubmitButton />
        </form>
    </>
  );
}
