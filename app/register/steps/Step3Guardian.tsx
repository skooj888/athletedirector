import { Field, TextInput, Select, SectionHeading, Divider } from '../FormComponents'
import type { StepProps } from '../types'

const RELATIONSHIPS = [
  'Mother', 'Father', 'Stepmother', 'Stepfather',
  'Legal Guardian', 'Grandmother', 'Grandfather', 'Other',
]

function GuardianFields({
  prefix,
  label,
  formData,
  errors,
  update,
}: {
  prefix: 'guardian1' | 'guardian2'
  label: string
  formData: StepProps['formData']
  errors: Record<string, string>
  update: StepProps['update']
}) {
  const f = (field: string) => `${prefix}_${field}` as keyof StepProps['formData']
  const v = (field: string) => formData[f(field)] as string
  const e = (field: string) => errors[`${prefix}_${field}`]

  return (
    <div className="space-y-5">
      <h3 className="font-medium text-gray-800">{label}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full Name" id={f('full_name')} required={prefix === 'guardian1'} error={e('full_name')}>
          <TextInput
            id={f('full_name')}
            value={v('full_name')}
            onChange={(val) => update(f('full_name'), val)}
            placeholder="Full name"
            error={e('full_name')}
          />
        </Field>

        <Field label="Relationship to Student" id={f('relationship')} required={prefix === 'guardian1'} error={e('relationship')}>
          <Select
            id={f('relationship')}
            value={v('relationship')}
            onChange={(val) => update(f('relationship'), val)}
            error={e('relationship')}
          >
            <option value="">Select…</option>
            {RELATIONSHIPS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Field label="Cell Phone" id={f('cell_phone')} required={prefix === 'guardian1'} error={e('cell_phone')}>
          <TextInput
            id={f('cell_phone')}
            type="tel"
            value={v('cell_phone')}
            onChange={(val) => update(f('cell_phone'), val)}
            placeholder="(555) 000-0000"
            error={e('cell_phone')}
          />
        </Field>
        <Field label="Home Phone" id={f('home_phone')}>
          <TextInput
            id={f('home_phone')}
            type="tel"
            value={v('home_phone')}
            onChange={(val) => update(f('home_phone'), val)}
            placeholder="(555) 000-0000"
          />
        </Field>
        <Field label="Work Phone" id={f('work_phone')}>
          <TextInput
            id={f('work_phone')}
            type="tel"
            value={v('work_phone')}
            onChange={(val) => update(f('work_phone'), val)}
            placeholder="(555) 000-0000"
          />
        </Field>
      </div>

      <Field
        label="Email Address"
        id={f('email')}
        required={prefix === 'guardian1'}
        error={e('email')}
        hint={prefix === 'guardian1' ? 'Registration confirmation will be sent here.' : undefined}
      >
        <TextInput
          id={f('email')}
          type="email"
          value={v('email')}
          onChange={(val) => update(f('email'), val)}
          placeholder="email@example.com"
          error={e('email')}
        />
      </Field>
    </div>
  )
}

export default function Step3Guardian({ formData, errors, update }: StepProps) {
  return (
    <div className="space-y-5">
      <SectionHeading
        title="Parent / Guardian Information"
        description="Provide contact information for the primary guardian. A second guardian is optional."
      />

      <GuardianFields
        prefix="guardian1"
        label="Primary Guardian"
        formData={formData}
        errors={errors}
        update={update}
      />

      <Divider label="Second Guardian (Optional)" />

      <div className="flex items-center gap-3">
        <input
          id="has_second_guardian"
          type="checkbox"
          checked={formData.has_second_guardian}
          onChange={(e) => update('has_second_guardian', e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <label htmlFor="has_second_guardian" className="text-sm text-gray-700">
          Add a second guardian
        </label>
      </div>

      {formData.has_second_guardian && (
        <GuardianFields
          prefix="guardian2"
          label="Second Guardian"
          formData={formData}
          errors={errors}
          update={update}
        />
      )}
    </div>
  )
}
