'use client';

import { contactSubmitInput, type ContactSubmitInput } from '@adopt-ai/api-contract';
import { Button, siteContact } from '@adopt-ai/ui-web';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import { trpc } from '@/lib/trpc/client';

const engagementLabels: Record<ContactSubmitInput['engagement'], string> = {
  spark: 'Spark · $2,400',
  lift: 'Lift · $5,800',
  scale: 'Scale · from $12k',
  'not-sure': 'Not sure yet',
};

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const submit = trpc.marketing.contact.submit.useMutation({
    onSuccess: () => setSubmitted(true),
  });

  // The form is taller than the confirmation: without this the visitor, who is at the
  // send button, is left looking at an empty card.
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!submitted) return;
    confirmation.current?.focus({ preventScroll: true });
    confirmation.current?.scrollIntoView({ block: 'center' });
  }, [submitted]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactSubmitInput>({
    resolver: zodResolver(contactSubmitInput),
    defaultValues: { engagement: 'not-sure' },
  });

  const engagement = watch('engagement');
  const sending = isSubmitting || submit.isPending;

  if (submitted) {
    return (
      <div
        ref={confirmation}
        role="status"
        tabIndex={-1}
        className="border-hairline bg-paper focus:outline-hidden self-start rounded-3xl border p-10"
      >
        <h3 className="font-display text-heading">Got it. We&rsquo;ll be in touch.</h3>
        <p className="text-ink-soft mt-4">
          We have your message. If you would rather fix a time now, book a call and it is confirmed
          straight away.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit((data) => submit.mutate(data))(e)}
      className="border-hairline bg-paper shadow-card-light rounded-3xl border p-8"
      noValidate
    >
      {/* Honeypot — bots fill this; humans never see it. */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        {...register('hp')}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="Your name" error={errors.name?.message}>
          <input
            type="text"
            className="border-hairline bg-paper font-body text-ink focus:border-accent focus:outline-hidden text-small w-full rounded-xl border px-3.5 py-3 transition-colors"
            autoComplete="name"
            {...register('name')}
          />
        </Field>
        <Field label="Work email" error={errors.email?.message}>
          <input
            type="email"
            className="border-hairline bg-paper font-body text-ink focus:border-accent focus:outline-hidden text-small w-full rounded-xl border px-3.5 py-3 transition-colors"
            autoComplete="email"
            {...register('email')}
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Company" error={errors.company?.message}>
          <input
            type="text"
            className="border-hairline bg-paper font-body text-ink focus:border-accent focus:outline-hidden text-small w-full rounded-xl border px-3.5 py-3 transition-colors"
            autoComplete="organization"
            {...register('company')}
          />
        </Field>
      </div>

      <div className="mt-6">
        <div className="text-label text-ink-soft tracking-label mb-2 font-mono font-medium uppercase">
          Engagement
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(engagementLabels) as ContactSubmitInput['engagement'][]).map((key) => {
            const active = engagement === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setValue('engagement', key)}
                className={
                  active
                    ? 'bg-ink text-cream text-label rounded-full px-4 py-2'
                    : 'border-hairline text-label rounded-full border px-4 py-2'
                }
              >
                {engagementLabels[key]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <Field label="The workflow" error={errors.workflow?.message}>
          <textarea
            rows={5}
            className="border-hairline bg-paper font-body text-ink focus:border-accent focus:outline-hidden text-small min-h-[140px] w-full resize-y rounded-xl border px-3.5 py-3 transition-colors"
            placeholder="What does someone on the team do today that you wish they didn't have to?"
            {...register('workflow')}
          />
        </Field>
      </div>

      {submit.isError && (
        <p className="text-accent-deep text-label mt-4" role="alert">
          {submit.error.data?.code === 'TOO_MANY_REQUESTS' ? (
            submit.error.message
          ) : (
            <>
              Your message was not sent. Please try again, or write to{' '}
              <a href={`mailto:${siteContact.email}`} className="underline">
                {siteContact.email}
              </a>
              .
            </>
          )}
        </p>
      )}

      <div className="mt-7">
        <Button type="submit" variant="primary" className="w-full" disabled={sending}>
          {sending ? 'Sending…' : 'Request a working session'}
        </Button>
      </div>
      <p className="text-small text-ink-soft mt-5 text-center">We never share your email. Ever.</p>
    </form>
  );
}

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="block">
      <span className="text-label text-ink-soft tracking-label mb-1.5 block font-mono font-medium uppercase">
        {label}
      </span>
      {children}
      {error && (
        <span className="text-accent-deep text-label mt-1 block" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
