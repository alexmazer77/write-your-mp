'use client';

import { useState, FormEvent } from 'react';
import { UserInfo, PROVINCES, ROLE_OPTIONS } from '@/lib/types';

interface UserInfoFormProps {
  initialValues: UserInfo | null;
  onSubmit: (info: UserInfo) => void;
}

export default function UserInfoForm({ initialValues, onSubmit }: UserInfoFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState<UserInfo>(
    initialValues || {
      firstName: '',
      lastName: '',
      email: '',
      title: '',
      organization: '',
      role: 'advisor',
      roleDescription: '',
      streetAddress: '',
      city: '',
      province: 'ON',
      postalCode: '',
      personalNote: '',
    }
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onSubmit(form);
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field: keyof UserInfo, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const inputClass =
    'w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#273f63] focus:border-transparent transition';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Tell us about yourself</h2>
        <p className="text-sm text-gray-500 mt-1">
          We&apos;ll use this to personalize your letter and find your MP.
        </p>
      </div>

      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>First Name *</label>
          <input
            type="text"
            required
            value={form.firstName}
            onChange={(e) => updateField('firstName', e.target.value)}
            className={inputClass}
            placeholder="Jane"
          />
        </div>
        <div>
          <label className={labelClass}>Last Name *</label>
          <input
            type="text"
            required
            value={form.lastName}
            onChange={(e) => updateField('lastName', e.target.value)}
            className={inputClass}
            placeholder="Smith"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className={labelClass}>Email Address *</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => updateField('email', e.target.value)}
          className={inputClass}
          placeholder="jane.smith@example.com"
        />
      </div>

      {/* Title and Organization */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Your Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => updateField('title', e.target.value)}
            className={inputClass}
            placeholder="Senior Benefits Advisor"
          />
        </div>
        <div>
          <label className={labelClass}>Organization *</label>
          <input
            type="text"
            required
            value={form.organization}
            onChange={(e) => updateField('organization', e.target.value)}
            className={inputClass}
            placeholder="ABC Financial"
          />
        </div>
      </div>

      {/* Role */}
      <div>
        <label className={labelClass}>Your Role Category *</label>
        <select
          value={form.role}
          onChange={(e) => updateField('role', e.target.value)}
          className={inputClass}
        >
          {ROLE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {form.role === 'other' && (
        <div>
          <label className={labelClass}>Describe your role</label>
          <input
            type="text"
            value={form.roleDescription || ''}
            onChange={(e) => updateField('roleDescription', e.target.value)}
            className={inputClass}
            placeholder="e.g., Employer, HR professional, concerned citizen..."
          />
        </div>
      )}

      {/* Address */}
      <div>
        <label className={labelClass}>Street Address *</label>
        <input
          type="text"
          required
          value={form.streetAddress}
          onChange={(e) => updateField('streetAddress', e.target.value)}
          className={inputClass}
          placeholder="123 Main Street"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>City *</label>
          <input
            type="text"
            required
            value={form.city}
            onChange={(e) => updateField('city', e.target.value)}
            className={inputClass}
            placeholder="Toronto"
          />
        </div>
        <div>
          <label className={labelClass}>Province *</label>
          <select
            value={form.province}
            onChange={(e) => updateField('province', e.target.value)}
            className={inputClass}
          >
            {PROVINCES.map((prov) => (
              <option key={prov.code} value={prov.code}>
                {prov.code}
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label className={labelClass}>Postal Code *</label>
          <input
            type="text"
            required
            value={form.postalCode}
            onChange={(e) => updateField('postalCode', e.target.value.toUpperCase())}
            className={inputClass}
            placeholder="M5V 2T6"
            maxLength={7}
          />
        </div>
      </div>

      {/* Personal note */}
      <div>
        <label className={labelClass}>
          Personal context{' '}
          <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <textarea
          value={form.personalNote || ''}
          onChange={(e) => updateField('personalNote', e.target.value)}
          className={`${inputClass} h-24 resize-none`}
          placeholder="e.g., I've been advising small employers for 15 years and consistently see them unable to offer retirement plans due to cost..."
        />
        <p className="text-xs text-gray-400 mt-1">
          This will be woven into your letter to make it more personal and compelling.
        </p>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-[#273f63] text-white font-semibold rounded-lg hover:bg-[#1a2a42] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-white rounded-full loading-dot"></div>
              <div className="w-2 h-2 bg-white rounded-full loading-dot"></div>
              <div className="w-2 h-2 bg-white rounded-full loading-dot"></div>
            </div>
            Finding your MP...
          </>
        ) : (
          <>
            Find My MP
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
