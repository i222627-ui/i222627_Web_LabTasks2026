/** Country-specific options for state/province, phone, and postal validation */

export const COUNTRIES = [
  {
    code: 'US',
    name: 'United States',
    phoneExample: '(555) 123-4567 or 555-123-4567',
    phoneTest: (v) => {
      const d = v.replace(/\D/g, '')
      return d.length === 10
    },
    postalExample: '12345 or 12345-6789',
    postalTest: (v) => /^\d{5}(-\d{4})?$/.test(v.trim()),
    regions: [
      { value: 'CA', label: 'California' },
      { value: 'NY', label: 'New York' },
      { value: 'TX', label: 'Texas' },
      { value: 'FL', label: 'Florida' },
      { value: 'WA', label: 'Washington' },
    ],
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    phoneExample: '07123 456789 or +44 7123 456789',
    phoneTest: (v) => {
      const s = v.replace(/\s/g, '')
      return /^(\+447|07)\d{9}$/.test(s) || /^\+44\d{10,12}$/.test(s)
    },
    postalExample: 'SW1A 1AA',
    postalTest: (v) => /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(v.trim()),
    regions: [
      { value: 'ENG', label: 'England' },
      { value: 'SCT', label: 'Scotland' },
      { value: 'WLS', label: 'Wales' },
      { value: 'NIR', label: 'Northern Ireland' },
    ],
  },
  {
    code: 'CA',
    name: 'Canada',
    phoneExample: '(416) 555-0123',
    phoneTest: (v) => {
      const d = v.replace(/\D/g, '')
      return d.length === 10
    },
    postalExample: 'K1A 0B1',
    postalTest: (v) => /^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/i.test(v.trim()),
    regions: [
      { value: 'ON', label: 'Ontario' },
      { value: 'BC', label: 'British Columbia' },
      { value: 'QC', label: 'Quebec' },
      { value: 'AB', label: 'Alberta' },
    ],
  },
  {
    code: 'PK',
    name: 'Pakistan',
    phoneExample: '0300-1234567 (mobile)',
    phoneTest: (v) => {
      const d = v.replace(/\D/g, '')
      if (d.length < 10 || d.length > 13) return false
      if (d.startsWith('92')) return d[2] === '3'
      if (d.startsWith('03')) return true
      return d.length === 10 && d[0] === '3'
    },
    postalExample: '75500',
    postalTest: (v) => /^\d{5}$/.test(v.trim()),
    regions: [
      { value: 'PB', label: 'Punjab' },
      { value: 'SD', label: 'Sindh' },
      { value: 'KP', label: 'Khyber Pakhtunkhwa' },
      { value: 'BA', label: 'Balochistan' },
    ],
  },
  {
    code: 'AU',
    name: 'Australia',
    phoneExample: '0412 345 678',
    phoneTest: (v) => {
      const d = v.replace(/\D/g, '')
      if (d.startsWith('61')) return d.length >= 11 && d[2] === '4'
      return d.startsWith('04') && d.length === 10
    },
    postalExample: '2000',
    postalTest: (v) => /^\d{4}$/.test(v.trim()),
    regions: [
      { value: 'NSW', label: 'New South Wales' },
      { value: 'VIC', label: 'Victoria' },
      { value: 'QLD', label: 'Queensland' },
      { value: 'WA', label: 'Western Australia' },
    ],
  },
]

export function getCountry(code) {
  return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0]
}
