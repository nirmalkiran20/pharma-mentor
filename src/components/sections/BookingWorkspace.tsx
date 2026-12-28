"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Lock,
  MessageCircle,
} from "lucide-react";
import { buildWhatsAppUrl, isWhatsAppConfigured } from "@/data/contact";
import { consultationPackages } from "@/data/packages";
import {
  TOPIC_SELECTION_EVENT,
  TOPIC_STORAGE_KEY,
  researchTopics,
} from "@/data/research-topics";
import { siteConfig } from "@/data/site";
import { Badge, Button, Card } from "@/components/ui";
import { cn } from "@/lib/cn";

type ProgrammeOption = "B.Pharm" | "M.Pharm" | "Other";
type WeekendDay = "Saturday" | "Sunday";

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  institution: string;
  programme: ProgrammeOption;
  domain: string;
  topic: string;
  packageId: string;
  preferredDay: WeekendDay;
  preferredTime: string;
  query: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

interface TopicSelectionDetail {
  id?: string;
  title?: string;
  domainLabel?: string;
}

const initialFormState: BookingFormState = {
  fullName: "",
  email: "",
  phone: "",
  institution: "",
  programme: "B.Pharm",
  domain: siteConfig.specialisations[0].title,
  topic: "",
  packageId: consultationPackages[0].id,
  preferredDay: "Saturday",
  preferredTime: "",
  query: "",
};

function validateForm(values: BookingFormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  const emailValue = values.email.trim();
  if (!emailValue) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter your WhatsApp or mobile number.";
  } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid mobile number (10 to 15 digits).";
  }

  if (!values.institution.trim()) {
    errors.institution = "Please enter your college or university name.";
  }

  if (!values.domain.trim()) {
    errors.domain = "Please select a research domain.";
  }

  if (!values.packageId.trim()) {
    errors.packageId = "Please select a preferred consultation package.";
  }

  if (!values.preferredDay) {
    errors.preferredDay = "Please select Saturday or Sunday.";
  }

  if (!values.preferredTime.trim()) {
    errors.preferredTime = "Please enter your preferred time.";
  }

  if (!values.query.trim() || values.query.trim().length < 12) {
    errors.query =
      "Please share a brief description of your research query (at least 12 characters).";
  }

  return errors;
}

function formatWhatsAppMessage(values: BookingFormState): string {
  const selectedPackage = consultationPackages.find(
    (pkg) => pkg.id === values.packageId
  );
  const packageSummary = selectedPackage
    ? `${selectedPackage.name} (${selectedPackage.priceLabel}, ${selectedPackage.duration} — illustrative)`
    : values.packageId;

  const lines = [
    "Hello PharmaMentor, I would like to request a weekend research consultation.",
    "",
    `Student Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `WhatsApp / Mobile: ${values.phone.trim()}`,
    `College / University: ${values.institution.trim()}`,
    `Academic Programme: ${values.programme}`,
    `Research Domain: ${values.domain}`,
    `Selected Research Topic: ${values.topic.trim() || "To be discussed"}`,
    `Preferred Package: ${packageSummary}`,
    `Preferred Weekend Day: ${values.preferredDay}`,
    `Preferred Time: ${values.preferredTime.trim()}`,
    `Research Query: ${values.query.trim()}`,
    "",
    "Please note: I understand this is a consultation request subject to mentor approval and schedule confirmation.",
  ];

  return lines.join("\n");
}

const inputBaseClasses =
  "w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-blue focus:bg-surface focus:outline-none focus:ring-2 focus:ring-teal/30";

export function BookingWorkspace() {
  const formId = useId();
  const [form, setForm] = useState<BookingFormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [prefilledNotice, setPrefilledNotice] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Listen for topic selections from ResearchTopicsExplorer and check initial topic selection.
  // Only the selected research topic title/domain is read — no student personal details are ever stored.
  useEffect(() => {
    const applyTopicSelection = (detail: TopicSelectionDetail | null) => {
      if (!detail?.title) return;

      setForm((prev) => ({
        ...prev,
        topic: detail.title ?? prev.topic,
        domain: detail.domainLabel ?? prev.domain,
      }));
      setPrefilledNotice(detail.title);
      setSubmittedMessage(null);
    };

    try {
      const stored = window.sessionStorage.getItem(TOPIC_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as TopicSelectionDetail;
        applyTopicSelection(parsed);
      }
    } catch {
      // Ignore unavailable storage or malformed JSON.
    }

    const handleTopicEvent = (event: Event) => {
      const customEvent = event as CustomEvent<TopicSelectionDetail>;
      applyTopicSelection(customEvent.detail);
    };

    window.addEventListener(TOPIC_SELECTION_EVENT, handleTopicEvent);
    return () => {
      window.removeEventListener(TOPIC_SELECTION_EVENT, handleTopicEvent);
    };
  }, []);

  const updateField = <K extends keyof BookingFormState>(
    field: K,
    value: BookingFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submittedMessage) {
      setSubmittedMessage(null);
    }
    if (copied) {
      setCopied(false);
    }
  };

  const handleSelectPackage = (packageId: string) => {
    updateField("packageId", packageId);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedMessage(null);
      return;
    }

    const message = formatWhatsAppMessage(form);
    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const whatsAppReady = isWhatsAppConfigured();
  const whatsAppHref = submittedMessage
    ? buildWhatsAppUrl(submittedMessage)
    : null;
  const errorCount = Object.keys(errors).length;

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* PART A: Consultation Packages Column */}
      <div className="space-y-5 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal/25 bg-teal-soft/75 px-4 py-3 text-sm text-navy">
          <div className="flex items-center gap-2.5 font-medium">
            <CalendarDays
              className="h-4 w-4 shrink-0 text-teal-dark"
              aria-hidden="true"
            />
            <span>Weekend Availability: Saturday &amp; Sunday</span>
          </div>
          <Badge variant="teal">Request Only</Badge>
        </div>

        <div className="space-y-4">
          {consultationPackages.map((pkg) => {
            const isSelected = form.packageId === pkg.id;

            return (
              <Card
                key={pkg.id}
                padding="md"
                className={cn(
                  "relative transition-all duration-200",
                  isSelected
                    ? "border-blue ring-2 ring-blue/20"
                    : pkg.highlighted
                      ? "border-teal/45 hover:border-blue/50"
                      : "border-line hover:border-blue/40"
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy">
                      {pkg.name}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                      <Clock className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
                      {pkg.duration}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-heading text-2xl font-bold tracking-tight text-navy">
                      {pkg.priceLabel}
                    </p>
                    <p className="text-[11px] font-medium text-ink-muted">
                      {pkg.priceNote}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-ink-secondary">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <Button
                    type="button"
                    variant={isSelected ? "primary" : "outline"}
                    size="sm"
                    className="w-full"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectPackage(pkg.id)}
                  >
                    {isSelected ? "Selected Package" : "Select This Package"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        <p className="flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-xs leading-5 text-ink-muted">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-blue"
            aria-hidden="true"
          />
          <span>
            Displayed consultation prices are illustrative placeholders and not
            approved final commercial rates. No online payment is collected at
            this stage.
          </span>
        </p>
      </div>

      {/* PART B: Weekend Consultation Booking Form Column */}
      <div className="lg:col-span-7">
        <Card padding="lg" className="border-line/90">
          <div className="border-b border-line pb-5">
            <h3 className="font-heading text-2xl font-bold text-navy">
              Book Your Research Consultation
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-ink-secondary">
              Request an individual pharmaceutical research consultation during
              available weekend sessions (Saturday and Sunday). This submits a
              consultation request subject to mentor approval.
            </p>
          </div>

          {prefilledNotice ? (
            <div
              role="status"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-blue/25 bg-blue-soft/65 px-4 py-3 text-xs leading-5 text-navy sm:text-sm"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                aria-hidden="true"
              />
              <span>
                Topic prefilled from explorer:{" "}
                <strong className="font-semibold">{prefilledNotice}</strong>.
                You can edit or change it below.
              </span>
            </div>
          ) : null}

          {errorCount > 0 ? (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-900 sm:text-sm"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                aria-hidden="true"
              />
              <span>
                Please review and complete the highlighted{" "}
                {errorCount === 1 ? "field" : `${errorCount} fields`} below.
              </span>
            </div>
          ) : null}

          <form
            noValidate
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${formId}-name`}
                  className="mb-1.5 block text-sm font-medium text-navy"
                >
                  Student Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id={`${formId}-name`}
                  type="text"
                  autoComplete="name"
                  required
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? `${formId}-name-error` : undefined
                  }
                  placeholder="Enter your full name"
                  className={cn(
                    inputBaseClasses,
                    errors.fullName ? "border-red-400" : "border-line"
                  )}
                />
                {errors.fullName ? (
                  <p
                    id={`${formId}-name-error`}
                    className="mt-1 text-xs text-red-700"
                  >
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={`${formId}-email`}
                  className="mb-1.5 block text-sm font-medium text-navy"
                >
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  id={`${formId}-email`}
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? `${formId}-email-error` : undefined
                  }
                  placeholder="you@example.com"
                  className={cn(
                    inputBaseClasses,
                    errors.email ? "border-red-400" : "border-line"
                  )}
                />
                {errors.email ? (
                  <p
                    id={`${formId}-email-error`}
                    className="mt-1 text-xs text-red-700"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${formId}-phone`}
                  className="mb-1.5 block text-sm font-medium text-navy"
                >
                  WhatsApp / Mobile Number <span className="text-red-600">*</span>
                </label>
                <input
                  id={`${formId}-phone`}
                  type="tel"
                  autoComplete="tel"
                  required
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? `${formId}-phone-error` : undefined
                  }
                  placeholder="e.g., +91 98765 43210"
                  className={cn(
                    inputBaseClasses,
                    errors.phone ? "border-red-400" : "border-line"
                  )}
                />
                {errors.phone ? (
                  <p
                    id={`${formId}-phone-error`}
                    className="mt-1 text-xs text-red-700"
                  >
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={`${formId}-programme`}
                  className="mb-1.5 block text-sm font-medium text-navy"
                >
                  Academic Programme <span className="text-red-600">*</span>
                </label>
                <select
                  id={`${formId}-programme`}
                  value={form.programme}
                  onChange={(e) =>
                    updateField("programme", e.target.value as ProgrammeOption)
                  }
                  className={cn(inputBaseClasses, "border-line")}
                >
                  <option value="B.Pharm">B.Pharm</option>
                  <option value="M.Pharm">M.Pharm</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor={`${formId}-institution`}
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                College / University Name <span className="text-red-600">*</span>
              </label>
              <input
                id={`${formId}-institution`}
                type="text"
                autoComplete="organization"
                required
                value={form.institution}
                onChange={(e) => updateField("institution", e.target.value)}
                aria-invalid={Boolean(errors.institution)}
                aria-describedby={
                  errors.institution ? `${formId}-institution-error` : undefined
                }
                placeholder="Enter your college or university"
                className={cn(
                  inputBaseClasses,
                  errors.institution ? "border-red-400" : "border-line"
                )}
              />
              {errors.institution ? (
                <p
                  id={`${formId}-institution-error`}
                  className="mt-1 text-xs text-red-700"
                >
                  {errors.institution}
                </p>
              ) : null}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${formId}-domain`}
                  className="mb-1.5 block text-sm font-medium text-navy"
                >
                  Research Domain <span className="text-red-600">*</span>
                </label>
                <select
                  id={`${formId}-domain`}
                  value={form.domain}
                  onChange={(e) => updateField("domain", e.target.value)}
                  aria-invalid={Boolean(errors.domain)}
                  className={cn(
                    inputBaseClasses,
                    errors.domain ? "border-red-400" : "border-line"
                  )}
                >
                  {siteConfig.specialisations.map((spec) => (
                    <option key={spec.id} value={spec.title}>
                      {spec.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${formId}-package`}
                  className="mb-1.5 block text-sm font-medium text-navy"
                >
                  Preferred Consultation Package{" "}
                  <span className="text-red-600">*</span>
                </label>
                <select
                  id={`${formId}-package`}
                  value={form.packageId}
                  onChange={(e) => updateField("packageId", e.target.value)}
                  aria-invalid={Boolean(errors.packageId)}
                  className={cn(
                    inputBaseClasses,
                    errors.packageId ? "border-red-400" : "border-line"
                  )}
                >
                  {consultationPackages.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} ({pkg.priceLabel} — illustrative)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor={`${formId}-topic`}
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Selected Research Topic
              </label>
              <input
                id={`${formId}-topic`}
                type="text"
                list={`${formId}-topic-options`}
                value={form.topic}
                onChange={(e) => updateField("topic", e.target.value)}
                placeholder="Choose an illustrative topic or enter your own"
                className={cn(inputBaseClasses, "border-line")}
              />
              <datalist id={`${formId}-topic-options`}>
                {researchTopics.map((topic) => (
                  <option key={topic.id} value={topic.title} />
                ))}
              </datalist>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${formId}-day`}
                  className="mb-1.5 block text-sm font-medium text-navy"
                >
                  Preferred Day <span className="text-red-600">*</span>
                </label>
                <select
                  id={`${formId}-day`}
                  value={form.preferredDay}
                  onChange={(e) =>
                    updateField("preferredDay", e.target.value as WeekendDay)
                  }
                  className={cn(inputBaseClasses, "border-line")}
                >
                  <option value="Saturday">Saturday</option>
                  <option value="Sunday">Sunday</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${formId}-time`}
                  className="mb-1.5 block text-sm font-medium text-navy"
                >
                  Preferred Time <span className="text-red-600">*</span>
                </label>
                <input
                  id={`${formId}-time`}
                  type="time"
                  required
                  value={form.preferredTime}
                  onChange={(e) => updateField("preferredTime", e.target.value)}
                  aria-invalid={Boolean(errors.preferredTime)}
                  aria-describedby={
                    errors.preferredTime
                      ? `${formId}-time-error`
                      : `${formId}-time-hint`
                  }
                  className={cn(
                    inputBaseClasses,
                    errors.preferredTime ? "border-red-400" : "border-line"
                  )}
                />
                {errors.preferredTime ? (
                  <p
                    id={`${formId}-time-error`}
                    className="mt-1 text-xs text-red-700"
                  >
                    {errors.preferredTime}
                  </p>
                ) : (
                  <p
                    id={`${formId}-time-hint`}
                    className="mt-1 text-[11px] text-ink-muted"
                  >
                    Indicate a preferred time; exact availability will be
                    confirmed by the mentor.
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor={`${formId}-query`}
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Brief Research Query <span className="text-red-600">*</span>
              </label>
              <textarea
                id={`${formId}-query`}
                rows={4}
                required
                value={form.query}
                onChange={(e) => updateField("query", e.target.value)}
                aria-invalid={Boolean(errors.query)}
                aria-describedby={
                  errors.query ? `${formId}-query-error` : undefined
                }
                placeholder="Briefly describe your project stage, research question, or the guidance you are looking for."
                className={cn(
                  inputBaseClasses,
                  "resize-y",
                  errors.query ? "border-red-400" : "border-line"
                )}
              />
              {errors.query ? (
                <p
                  id={`${formId}-query-error`}
                  className="mt-1 text-xs text-red-700"
                >
                  {errors.query}
                </p>
              ) : null}
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-line bg-canvas px-4 py-3 text-xs leading-5 text-ink-muted">
              <Lock
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-dark"
                aria-hidden="true"
              />
              <p>
                <strong className="font-medium text-ink-secondary">
                  Privacy Notice:
                </strong>{" "}
                Your submitted details are not saved in browser storage and are
                used only to prepare your consultation request and respond to
                you. This form submits a request subject to mentor approval — it
                is not an automatically confirmed booking.
              </p>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <MessageCircle className="h-4 w-4 text-teal" aria-hidden="true" />
              Prepare WhatsApp Consultation Request
            </Button>
          </form>

          {/* Post-Validation WhatsApp Request Panel */}
          {submittedMessage ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-2xl border border-teal/35 bg-teal-soft/55 p-5"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-heading text-base font-bold text-navy">
                    Consultation Request Ready
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-ink-secondary sm:text-sm">
                    Your details have been formatted as a consultation request
                    subject to mentor approval and weekend schedule
                    confirmation.
                  </p>

                  {whatsAppReady && whatsAppHref ? (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-navy px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                      >
                        <MessageCircle className="h-4 w-4 text-teal" aria-hidden="true" />
                        Open WhatsApp to Send Request
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleCopyMessage}
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        {copied ? "Copied Message" : "Copy Request Text"}
                      </Button>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3">
                      <p className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-5 text-amber-900">
                        <strong className="font-semibold">
                          WhatsApp Number Pending Configuration:
                        </strong>{" "}
                        Set{" "}
                        <code className="break-all font-mono">
                          MENTOR_WHATSAPP_NUMBER
                        </code>{" "}
                        in{" "}
                        <code className="break-all font-mono">
                          src/data/contact.ts
                        </code>{" "}
                        to enable the direct WhatsApp click-to-chat link. You can
                        copy your formatted request text below.
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleCopyMessage}
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        {copied ? "Copied Request Text" : "Copy Request Text"}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
