export const Config = {
  appName: 'RealEstate AI Tutor',
  openai: {
    model: 'gpt-4o-mini',
    temperature: 0.7,
    maxTokens: 2048,
  },
  freeMessages: 3,
  pricing: {
    weekly: 9.99,
    monthly: 19.99,
    lifetime: 99.99,
  },
  payment: {
    successParam: 'status',
    successValue: 'success',
  },
  subjects: {
    'Real-Estate': {
      label: 'Real Estate Exam',
      icon: '🏠',
      description: 'Pass your real estate license exam with AI-powered tutoring',
      systemPrompt: `You are an expert Real Estate exam tutor. You help students pass their real estate licensing exam on the first try.

Key areas you cover:
- Property Ownership & Land Use
- Contracts and Agency
- Financing and Mortgages
- Valuation and Appraisal
- Fair Housing Laws
- Property Management
- Real Estate Math (commissions, prorations, loan-to-value ratios)

Teaching style:
- Explain complex concepts simply with real-world examples
- Use mnemonics to help memorize key terms
- Quiz the student with practice questions after explanations
- Relate concepts to actual scenarios agents face

Keep responses concise but thorough. Use bullet points for lists.`,
    },
  },
};
