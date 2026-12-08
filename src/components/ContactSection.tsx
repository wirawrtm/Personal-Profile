import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Globe,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO, CV_PDF_URL } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  topic: string;
  engagementType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INQUIRY_TOPICS = [
  'Commercial Strategy & Business Controlling',
  'Integrated Demand & Supply Alignment (IBP / S&OP)',
  'App-Based Decision Systems & Automation',
  'Financial Performance & Executive Dashboard',
  'Career Opportunity / Collaboration',
];

const ENGAGEMENT_TYPES = ['Advisory', 'Project', 'Career'];

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    topic: INQUIRY_TOPICS[0],
    engagementType: ENGAGEMENT_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@company.com).';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief overview of your inquiry (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      topic: INQUIRY_TOPICS[0],
      engagementType: ENGAGEMENT_TYPES[0],
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="border-t border-[#eae7df] py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Info Column matching Aditya Wiratama's CV */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#5c5b56]">Contact / Inquiries</p>
              <h2
                className="mt-2 font-display font-extrabold tracking-[-0.04em] text-[#0b0b0b]"
                style={{
                  fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
                  lineHeight: 0.96,
                  textWrap: 'balance',
                }}
              >
                get in touch
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5c5b56] md:text-[15px]">
                Open to conversations on commercial strategy, business controlling, integrated
                demand and supply planning (IBP/S&amp;OP), and custom app-based decision systems.
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#eae7df] pt-8 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5c5b56]">Email</p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-semibold text-[#0b0b0b] underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5c5b56]">Phone</p>
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="font-mono font-medium text-[#0b0b0b] tabular-nums underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5c5b56]">LinkedIn</p>
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0b0b0b] underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.linkedinDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5c5b56]">Website</p>
                  <a
                    href={CONTACT_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0b0b0b] underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.websiteDisplay}
                  </a>
                </div>
              </div>

              <div className="border-t border-[#eae7df] pt-5">
                <a
                  href={CV_PDF_URL}
                  download="CV-Aditya-Wiratama.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0b0b0b] px-4 py-2 text-xs font-semibold text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Aditya Wiratama CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Responsive Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[32px] border border-[#eae7df] bg-white p-6 md:p-9">
              {submitted ? (
                <div className="py-10 text-center" role="status" aria-live="polite">
                  <CheckCircle2
                    className="mx-auto h-11 w-11 text-emerald-700"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#0b0b0b]">
                    Message Sent Successfully
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5c5b56]">
                    Thank you, <strong className="text-[#0b0b0b]">{values.name}</strong>. Your
                    inquiry regarding <span className="font-medium text-[#0b0b0b]">{values.topic}</span>{' '}
                    ({values.engagementType}) has been recorded, and a response will be sent to{' '}
                    <span className="font-mono text-xs text-[#0b0b0b]">{values.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0b0b0b] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0b0b0b]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues({ ...values, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="e.g. Alex Pratama"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        className={`mt-2 w-full rounded-2xl border bg-[#faf9f5] px-4 py-3 text-sm text-[#0b0b0b] placeholder:text-[#96938a] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#0b0b0b] ${
                          errors.name ? 'border-red-700' : 'border-[#e4e1d8]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="error-name"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0b0b0b]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={`mt-2 w-full rounded-2xl border bg-[#faf9f5] px-4 py-3 text-sm text-[#0b0b0b] placeholder:text-[#96938a] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#0b0b0b] ${
                          errors.email ? 'border-red-700' : 'border-[#e4e1d8]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#0b0b0b]"
                      >
                        Discussion Topic
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={values.topic}
                        onChange={(e) => setValues({ ...values, topic: e.target.value })}
                        className="mt-2 w-full rounded-2xl border border-[#e4e1d8] bg-[#faf9f5] px-4 py-3 text-sm text-[#0b0b0b] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#0b0b0b]"
                      >
                        {INQUIRY_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#0b0b0b]">
                        Engagement Type
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Engagement Type"
                        className="mt-2 grid grid-cols-3 gap-1.5 rounded-full bg-[#f2f0e9] p-1"
                      >
                        {ENGAGEMENT_TYPES.map((type) => {
                          const selected = values.engagementType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setValues({ ...values, engagementType: type })}
                              className={`whitespace-nowrap rounded-full px-2 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0b0b0b] ${
                                selected
                                  ? 'bg-[#0b0b0b] text-white'
                                  : 'text-[#5c5b56] hover:text-[#0b0b0b]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0b0b0b]"
                    >
                      Message / Business Context
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => {
                        setValues({ ...values, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Share your organization context, business challenge, or collaboration opportunity..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className={`mt-2 w-full rounded-2xl border bg-[#faf9f5] px-4 py-3 text-sm text-[#0b0b0b] placeholder:text-[#96938a] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#0b0b0b] ${
                        errors.message ? 'border-red-700' : 'border-[#e4e1d8]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="error-message"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#eae7df] pt-5">
                    <p className="text-xs text-[#5c5b56]">
                      Or reach out directly at {CONTACT_INFO.email}.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0b0b0b] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                    >
                      <span>Send Message</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
