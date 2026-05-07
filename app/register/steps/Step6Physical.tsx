import { Field, TextInput, SectionHeading } from '../FormComponents'
import type { StepProps } from '../types'

export default function Step6Physical({ formData, errors, update }: StepProps) {
  return (
    <div className="space-y-5">
      <SectionHeading
        title="Physical Examination"
        description="Most schools require a valid sports physical before a student can participate. Check with your athletic director if you are unsure."
      />

      <div className="rounded-lg border-2 border-gray-200 p-5">
        <div className="flex items-start gap-3">
          <input
            id="physical_on_file"
            type="checkbox"
            checked={formData.physical_on_file}
            onChange={(e) => update('physical_on_file', e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <div>
            <label htmlFor="physical_on_file" className="text-sm font-medium text-gray-900">
              A current sports physical has been completed for this student athlete
            </label>
            <p className="mt-1 text-xs text-gray-500">
              A sports physical is typically valid for one calendar year from the date of examination.
            </p>
          </div>
        </div>
      </div>

      {formData.physical_on_file && (
        <div className="space-y-5 pl-2 border-l-4 border-indigo-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field
              label="Date of Physical"
              id="physical_date"
              required
              error={errors.physical_date}
            >
              <TextInput
                id="physical_date"
                type="date"
                value={formData.physical_date}
                onChange={(v) => update('physical_date', v)}
                error={errors.physical_date}
              />
            </Field>

            <Field
              label="Examining Physician Name"
              id="physical_physician"
              required
              error={errors.physical_physician}
            >
              <TextInput
                id="physical_physician"
                value={formData.physical_physician}
                onChange={(v) => update('physical_physician', v)}
                placeholder="Dr. Full Name"
                error={errors.physical_physician}
              />
            </Field>
          </div>
        </div>
      )}

      {!formData.physical_on_file && (
        <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
          <strong>Reminder:</strong> Your student athlete will not be cleared to participate until a
          valid sports physical is on file with the athletic director.
        </div>
      )}
    </div>
  )
}
