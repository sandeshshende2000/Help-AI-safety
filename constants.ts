
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', trigger: 'Help' },
  { code: 'hi', name: 'Hindi', trigger: 'Bachao' },
  { code: 'bn', name: 'Bengali', trigger: 'Bachao' },
  { code: 'ta', name: 'Tamil', trigger: 'Kaapaatunga' },
  { code: 'te', name: 'Telugu', trigger: 'Kapada' },
  { code: 'kn', name: 'Kannada', trigger: 'Ulisi' },
  { code: 'ml', name: 'Malayalam', trigger: 'Sahaayikkoo' },
  { code: 'mr', name: 'Marathi', trigger: 'Vachva' },
  { code: 'gu', name: 'Gujarati', trigger: 'Bachavo' },
  { code: 'pa', name: 'Punjabi', trigger: 'Bachao' }
];

export const PLANS = {
  MONTHLY: { id: 'MONTHLY', name: 'Monthly Plan', price: 99, currency: 'INR' },
  YEARLY: { id: 'YEARLY', name: 'Yearly Plan', price: 499, currency: 'INR' }
};

export const STORAGE_KEYS = {
  USER: 'help_user_data',
  CONTACTS: 'help_contacts_data',
  LOGS: 'help_logs_data'
};
