import { Field, TextInput, Select, SectionHeading } from '../FormComponents'
import { US_STATES } from '../types'
import type { StepProps } from '../types'

const GRADES = [6, 7, 8, 9, 10, 11, 12]
const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say']

export default function Step1Student({ formData, errors, update }: StepProps) {
  return (
    <div className="space-y-5">
      <SectionHeading
        title="Student Information"
        description="Enter your student athlete's legal information exactly as it appears on official documents."
      />

      <Field label="Full Legal Name" id="full_legal_name" required error={errors.full_legal_name}>
        <TextInput
          id="full_legal_name"
          value={formData.full_legal_name}
          onChange={(v) => update('full_legal_name', v)}
          placeholder="e.g. Jordan Alexander Smith"
          error={errors.full_legal_name}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Date of Birth" id="date_of_birth" required error={errors.date_of_birth}>
          <TextInput
            id="date_of_birth"
            type="date"
            value={formData.date_of_birth}
            onChange={(v) => update('date_of_birth', v)}
            error={errors.date_of_birth}
          />
        </Field>

        <Field label="Grade" id="grade" required error={errors.grade}>
          <Select
            id="grade"
            value={formData.grade}
            onChange={(v) => update('grade', v)}
            error={errors.grade}
          >
            <option value="">Select grade…</option>
            {GRADES.map((g) => (
              <option key={g} value={String(g)}>
                {g}th Grade{g === 6 ? ' (6th)' : g === 11 ? ' (Junior)' : g === 12 ? ' (Senior)' : ''}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Gender" id="gender" required error={errors.gender}>
        <Select
          id="gender"
          value={formData.gender}
          onChange={(v) => update('gender', v)}
          error={errors.gender}
        >
          <option value="">Select…</option>
          {GENDER_OPTIONS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </Select>
      </Field>

      <Field label="Home Address" id="home_address" required error={errors.home_address}>
        <TextInput
          id="home_address"
          value={formData.home_address}
          onChange={(v) => update('home_address', v)}
          placeholder="Street address"
          error={errors.home_address}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="sm:col-span-1">
          <Field label="City" id="city" required error={errors.city}>
            <TextInput
              id="city"
              value={formData.city}
              onChange={(v) => update('city', v)}
              placeholder="City"
              error={errors.city}
            />
          </Field>
        </div>
        <Field label="State" id="state" required error={errors.state}>
          <Select
            id="state"
            value={formData.state}
            onChange={(v) => update('state', v)}
            error={errors.state}
          >
            <option value="">State</option>
            {US_STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </Select>
        </Field>
        <Field label="ZIP Code" id="zip" required error={errors.zip}>
          <TextInput
            id="zip"
            value={formData.zip}
            onChange={(v) => update('zip', v)}
            placeholder="62701"
            error={errors.zip}
          />
        </Field>
      </div>

      <Field
        label="Student ID Number"
        id="student_id_number"
        hint="Optional — found on your student's school ID card."
      >
        <TextInput
          id="student_id_number"
          value={formData.student_id_number}
          onChange={(v) => update('student_id_number', v)}
          placeholder="e.g. 100234"
        />
      </Field>
    </div>
  )
}
