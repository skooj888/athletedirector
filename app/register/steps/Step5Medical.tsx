import { Field, TextInput, Textarea, SectionHeading, Divider } from '../FormComponents'
import type { StepProps } from '../types'

export default function Step5Medical({ formData, errors, update }: StepProps) {
  return (
    <div className="space-y-5">
      <SectionHeading
        title="Medical Information"
        description="This information is kept confidential and is only accessed by school staff in case of a medical emergency. All fields are optional but strongly encouraged."
      />

      <div className="rounded-lg bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-blue-800">
        <strong>Privacy:</strong> Medical information is stored securely and is never shared outside of
        the school&apos;s athletic department.
      </div>

      <Divider label="Physician" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Physician / Doctor Name" id="physician_name">
          <TextInput
            id="physician_name"
            value={formData.physician_name}
            onChange={(v) => update('physician_name', v)}
            placeholder="Dr. Jane Smith"
          />
        </Field>
        <Field label="Physician Phone" id="physician_phone">
          <TextInput
            id="physician_phone"
            type="tel"
            value={formData.physician_phone}
            onChange={(v) => update('physician_phone', v)}
            placeholder="(555) 000-0000"
          />
        </Field>
      </div>

      <Divider label="Insurance" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="sm:col-span-1">
          <Field label="Insurance Provider" id="insurance_provider">
            <TextInput
              id="insurance_provider"
              value={formData.insurance_provider}
              onChange={(v) => update('insurance_provider', v)}
              placeholder="e.g. BlueCross"
            />
          </Field>
        </div>
        <Field label="Policy Number" id="policy_number">
          <TextInput
            id="policy_number"
            value={formData.policy_number}
            onChange={(v) => update('policy_number', v)}
            placeholder="Policy #"
          />
        </Field>
        <Field label="Group Number" id="group_number">
          <TextInput
            id="group_number"
            value={formData.group_number}
            onChange={(v) => update('group_number', v)}
            placeholder="Group #"
          />
        </Field>
      </div>

      <Divider label="Health History" />

      <Field
        label="Known Medical Conditions"
        id="known_conditions"
        hint="List any diagnoses, chronic conditions, or disabilities the coaching staff should be aware of."
      >
        <Textarea
          id="known_conditions"
          value={formData.known_conditions}
          onChange={(v) => update('known_conditions', v)}
          placeholder="e.g. Asthma, Type 1 Diabetes…"
        />
      </Field>

      <Field
        label="Allergies"
        id="allergies"
        hint="Include food, medication, and environmental allergies."
      >
        <Textarea
          id="allergies"
          value={formData.allergies}
          onChange={(v) => update('allergies', v)}
          placeholder="e.g. Penicillin, peanuts, bee stings…"
        />
      </Field>

      <Field
        label="Current Medications"
        id="current_medications"
        hint="List any prescription or over-the-counter medications taken regularly."
      >
        <Textarea
          id="current_medications"
          value={formData.current_medications}
          onChange={(v) => update('current_medications', v)}
          placeholder="e.g. Albuterol inhaler, Adderall 10mg…"
        />
      </Field>

      <div className="flex items-start gap-3 rounded-lg border border-gray-200 p-4">
        <input
          id="concussion_history"
          type="checkbox"
          checked={formData.concussion_history}
          onChange={(e) => update('concussion_history', e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <label htmlFor="concussion_history" className="text-sm text-gray-700 leading-relaxed">
          <span className="font-medium">Concussion history:</span> My student athlete has previously
          been diagnosed with one or more concussions.
        </label>
      </div>
    </div>
  )
}
