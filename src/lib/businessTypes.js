export const DEFAULT_BUSINESS_TYPE = 'generic';

export const DOCUMENT_TYPES = [
  { value: 'PROPOSAL', label: 'Proposal' },
  { value: 'ESTIMATE', label: 'Estimate' },
  { value: 'QUOTE', label: 'Quote' },
  { value: 'INVOICE', label: 'Invoice' },
];

export const BUSINESS_TYPES = {
  generic: {
    key: 'generic',
    label: 'General Document',
    unitOptions: ['Flat Rate', 'Per Hour', 'Per Visit', 'Per Item', 'Per Sq Ft'],
    fields: {
      documentType: {
        label: 'Document Type',
        required: true,
        kind: 'select',
        options: DOCUMENT_TYPES.map((d) => d.label),
        placeholder: 'Select document type',
      },

      projectName: {
        label: 'Job Name',
        placeholder: 'e.g., Service for 123 Main St',
        required: true,
        kind: 'text',
      },

      clientName: {
        label: 'Client Name',
        placeholder: 'Enter client name',
        required: true,
        kind: 'text',
      },

      clientAddress: {
        label: 'Service Address',
        placeholder: 'Enter service address',
        required: true,
        kind: 'textarea',
        rows: 2,
      },

      clientPhone: {
        label: 'Client Phone',
        placeholder: 'e.g., (217) 555-1234',
        required: false,
        kind: 'text',
      },

      clientEmail: {
        label: 'Client Email',
        placeholder: 'e.g., name@email.com',
        required: false,
        kind: 'text',
      },

      projectAddress: {
        label: 'Alternate Job Address',
        placeholder: 'If different from service address',
        required: false,
        kind: 'textarea',
        rows: 2,
      },

      paymentDown: {
        label: 'Deposit %',
        placeholder: 'Down %',
        required: false,
        kind: 'number',
      },

      paymentCompletion: {
        label: 'Balance %',
        placeholder: 'On completion %',
        required: false,
        kind: 'number',
      },

      notes: {
        label: 'Notes',
        placeholder: 'Add any notes here...',
        required: false,
        kind: 'textarea',
        rows: 4,
      },

      date: {
        label: 'Document Date',
        required: true,
        kind: 'date',
      },
    },
  },
};

