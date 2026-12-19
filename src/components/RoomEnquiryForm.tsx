import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS, GUEST_OPTIONS, ROOMS, buildWhatsAppUrl } from '../data/siteData';
import { trackEnquiryFormSubmit, trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RoomEnquiryFormProps {
  selectedRoom: string;
  onRoomChange: (room: string) => void;
}

interface FormState {
  fullName: string;
  mobileNumber: string;
  checkInDate: string;
  checkOutDate: string;
  guests: string;
  roomsRequired: string;
  requirements: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  checkInDate?: string;
  checkOutDate?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function RoomEnquiryForm({ selectedRoom, onRoomChange }: RoomEnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobileNumber: '',
    checkInDate: '',
    checkOutDate: '',
    guests: GUEST_OPTIONS[1],
    roomsRequired: '1 Room',
    requirements: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [today] = useState<string>(() => getTodayIso());

  useEffect(() => {
    if (selectedRoom) {
      setSubmittedUrl(null);
    }
  }, [selectedRoom]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.checkInDate) {
      nextErrors.checkInDate = 'Please select your check-in date.';
    }
    if (form.checkOutDate && form.checkInDate && form.checkOutDate < form.checkInDate) {
      nextErrors.checkOutDate = 'Check-out date must be after check-in.';
    }
    return nextErrors;
  };

  const composeWhatsAppMessage = (): string => {
    const roomLine = selectedRoom || 'Any Available Room';
    const checkOutLine = form.checkOutDate || 'To be confirmed';
    const notesLine = form.requirements.trim() || 'None specified';

    return [
      'Namaste Ganesha Sadan,',
      'I would like to enquire about room availability, tariff, and booking details:',
      '',
      `Full Name: ${form.fullName.trim()}`,
      `Mobile Number: ${form.mobileNumber.trim()}`,
      `Check-in Date: ${form.checkInDate}`,
      `Check-out Date: ${checkOutLine}`,
      `Guests: ${form.guests}`,
      `Rooms Required: ${form.roomsRequired}`,
      `Preferred Room Category: ${roomLine}`,
      `Additional Requirements: ${notesLine}`,
    ].join('\n');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const url = buildWhatsAppUrl(composeWhatsAppMessage());
    setSubmittedUrl(url);
    trackEnquiryFormSubmit(selectedRoom, form.guests);

    // Trigger anchor navigation cleanly without using window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="enquiry-form"
      className="w-full bg-white rounded-xl p-6 sm:p-8 shadow-xl shadow-black/20 border border-[#C7A665]/30 scroll-mt-24"
    >
      <div className="mb-5 pb-4 border-b border-[#123B2E]/10">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#9A7A3A]">
          Direct Enquiry
        </p>
        <h2 className="mt-1 font-display text-2xl sm:text-[28px] font-semibold text-[#123B2E] leading-tight">
          Room Enquiry Form
        </h2>
        <p className="mt-1.5 text-sm text-[#4A5F57]">
          Share your travel dates and guests to open a pre-filled WhatsApp enquiry.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-[#183028] mb-1"
          >
            Full Name <span className="text-[#9A7A3A]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            className={`w-full px-3.5 py-2.5 text-sm text-[#183028] placeholder:text-[#4A5F57]/60 bg-[#F8F5EC]/60 border rounded-md transition-colors ${
              errors.fullName
                ? 'border-red-700 bg-red-50/40'
                : 'border-[#123B2E]/20 hover:border-[#123B2E]/40 focus:border-[#123B2E] focus:bg-white'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobileNumber"
            className="block text-sm font-medium text-[#183028] mb-1"
          >
            Mobile Number <span className="text-[#9A7A3A]">*</span>
          </label>
          <input
            id="mobileNumber"
            name="mobileNumber"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+91 98765 43210"
            value={form.mobileNumber}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, mobileNumber: e.target.value }));
              if (errors.mobileNumber) {
                setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
              }
            }}
            className={`w-full px-3.5 py-2.5 text-sm text-[#183028] placeholder:text-[#4A5F57]/60 bg-[#F8F5EC]/60 border rounded-md transition-colors tabular-nums ${
              errors.mobileNumber
                ? 'border-red-700 bg-red-50/40'
                : 'border-[#123B2E]/20 hover:border-[#123B2E]/40 focus:border-[#123B2E] focus:bg-white'
            }`}
          />
          {errors.mobileNumber && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.mobileNumber}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="checkInDate"
              className="block text-sm font-medium text-[#183028] mb-1"
            >
              Check-in Date <span className="text-[#9A7A3A]">*</span>
            </label>
            <input
              id="checkInDate"
              name="checkInDate"
              type="date"
              min={today}
              required
              value={form.checkInDate}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, checkInDate: e.target.value }));
                if (errors.checkInDate) {
                  setErrors((prev) => ({ ...prev, checkInDate: undefined }));
                }
              }}
              className={`w-full px-3 py-2.5 text-sm text-[#183028] bg-[#F8F5EC]/60 border rounded-md transition-colors tabular-nums ${
                errors.checkInDate
                  ? 'border-red-700 bg-red-50/40'
                  : 'border-[#123B2E]/20 hover:border-[#123B2E]/40 focus:border-[#123B2E] focus:bg-white'
              }`}
            />
            {errors.checkInDate && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.checkInDate}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkOutDate"
              className="block text-sm font-medium text-[#183028] mb-1"
            >
              Check-out Date
            </label>
            <input
              id="checkOutDate"
              name="checkOutDate"
              type="date"
              min={form.checkInDate || today}
              value={form.checkOutDate}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, checkOutDate: e.target.value }));
                if (errors.checkOutDate) {
                  setErrors((prev) => ({ ...prev, checkOutDate: undefined }));
                }
              }}
              className={`w-full px-3 py-2.5 text-sm text-[#183028] bg-[#F8F5EC]/60 border rounded-md transition-colors tabular-nums ${
                errors.checkOutDate
                  ? 'border-red-700 bg-red-50/40'
                  : 'border-[#123B2E]/20 hover:border-[#123B2E]/40 focus:border-[#123B2E] focus:bg-white'
              }`}
            />
            {errors.checkOutDate && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.checkOutDate}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="guests"
              className="block text-sm font-medium text-[#183028] mb-1"
            >
              Guests
            </label>
            <select
              id="guests"
              name="guests"
              value={form.guests}
              onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
              className="w-full px-3 py-2.5 text-sm text-[#183028] bg-[#F8F5EC]/60 border border-[#123B2E]/20 hover:border-[#123B2E]/40 focus:border-[#123B2E] focus:bg-white rounded-md transition-colors"
            >
              {GUEST_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="roomsRequired"
              className="block text-sm font-medium text-[#183028] mb-1"
            >
              Rooms Required
            </label>
            <select
              id="roomsRequired"
              name="roomsRequired"
              value={form.roomsRequired}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, roomsRequired: e.target.value }))
              }
              className="w-full px-3 py-2.5 text-sm text-[#183028] bg-[#F8F5EC]/60 border border-[#123B2E]/20 hover:border-[#123B2E]/40 focus:border-[#123B2E] focus:bg-white rounded-md transition-colors"
            >
              <option value="1 Room">1 Room</option>
              <option value="2 Rooms">2 Rooms</option>
              <option value="3 Rooms">3 Rooms</option>
              <option value="4+ Rooms">4+ Rooms</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="roomPreference"
            className="block text-sm font-medium text-[#183028] mb-1"
          >
            Room Category
          </label>
          <select
            id="roomPreference"
            name="roomPreference"
            value={selectedRoom}
            onChange={(e) => onRoomChange(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm text-[#183028] bg-[#F8F5EC]/60 border border-[#123B2E]/20 hover:border-[#123B2E]/40 focus:border-[#123B2E] focus:bg-white rounded-md transition-colors"
          >
            <option value="">Any Available Room</option>
            {ROOMS.map((room) => (
              <option key={room.number} value={room.name}>
                {room.number} — {room.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="requirements"
            className="block text-sm font-medium text-[#183028] mb-1"
          >
            Additional Requirements
          </label>
          <textarea
            id="requirements"
            name="requirements"
            rows={2}
            placeholder="AC/non-AC preference, floor request, arrival timing, etc."
            value={form.requirements}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, requirements: e.target.value }))
            }
            className="w-full px-3.5 py-2.5 text-sm text-[#183028] placeholder:text-[#4A5F57]/60 bg-[#F8F5EC]/60 border border-[#123B2E]/20 hover:border-[#123B2E]/40 focus:border-[#123B2E] focus:bg-white rounded-md transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 text-sm font-semibold text-white bg-[#123B2E] hover:bg-[#0D2F24] rounded-md transition-colors cursor-pointer"
        >
          <WhatsAppIcon className="w-5 h-5 text-[#C7A665]" />
          <span>Send Enquiry on WhatsApp</span>
        </button>

        {submittedUrl && (
          <div
            role="status"
            className="mt-3 p-4 rounded-md bg-[#F8F5EC] border border-[#C7A665]/50 text-sm text-[#183028]"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#123B2E] shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="font-medium text-[#123B2E]">
                  Your WhatsApp enquiry is ready.
                </p>
                <p className="text-xs text-[#4A5F57] leading-relaxed">
                  If WhatsApp did not open automatically, click below to send your details directly to {BUSINESS.phoneDisplay}.
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('enquiry_form_confirmation', selectedRoom)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0D2F24] bg-[#C7A665] hover:bg-[#B89552] rounded-md transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
