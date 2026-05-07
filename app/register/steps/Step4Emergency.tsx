import { Field, TextInput, Select, SectionHeading } from '../FormComponents'
import type { StepProps } from '../types'

const RELATIONSHIPS = [
  'Aunt', 'Uncle', 'Grandparent', 'Neighbor', 'Family Friend',
  'Sibling', 'Cousin', 'Coach', 'Other',
]

export default function Step4Emergency({ formData, errors, update }: StepProps) {
  return (
    <div className="space-y-5">
      <SectionHeading
        title="Emergency Contact"
        description="Provide someone we can reach in an emergency who is NOT listed as a guardian above."
      />

      <Field label="Full Name" id="emergency_full_name" required error={errors.emergency_full_name}>
        <TextInput
          id="emergency_full_name"
          value={formData.emergency_full_name}
          onChange={(v) => update('emergency_full_name', v)}
          placeholder="Full name"
          error={errors.emergency_full_name}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Relationship to Student" id="emergency_relationship" required error={errors.emergency_relationship}>
          <Select
            id="emergency_relationship"
            value={formData.emergency_relationship}
            onChange={(v) => update('emergency_relationship', v)}
            error={errors.emergency_relationship}
          >
            <option value="">Select…</option>
            {RELATIONSHIPS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </Select>
        </Field>

        <Field label="Phone Number" id="emergency_phone" required error={errors.emergency_phone}>
          <TextInput
            id="emergency_phone"
            type="tel"
            value={formData.emergency_phone}
            onChange={(v) => update('emergency_phone', v)}
            placeholder="(555) 000-0000"
            error={errors.emergency_phone}
          />
        </Field>
      </div>

      <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
        <strong>Note:</strong> This person will only be contacted if we cannot reach the guardians listed
        on the previous page.
      </div>
    </div>
  )
}
