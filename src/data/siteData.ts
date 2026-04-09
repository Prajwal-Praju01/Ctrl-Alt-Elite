export type ServiceCategory = 'All' | 'Cosmetic' | 'Restorative' | 'Preventive' | 'Surgical'

export type BlogCategory =
  | 'All'
  | 'Oral Care'
  | 'Cosmetic'
  | 'Pediatric'
  | 'Emergency'

export type GalleryCategory =
  | 'All'
  | 'Smile Makeover'
  | 'Braces'
  | 'Whitening'
  | 'Implants'

export const hospitalMeta = {
  name: 'RajaRajeswari Dental Hospital',
  location: 'Bengaluru, Karnataka, India',
  established: 2003,
  tagline: 'Your Smile, Our Priority - Expert Dental Care in Bengaluru',
  phone: '+91-9876543210',
  email: 'info@rajarajeswaridental.com',
  address: 'RajaRajeswari Dental Hospital, Bengaluru, Karnataka 560098',
  hours: 'Mon-Sat 9am-8pm, Sun 10am-2pm',
  whatsappLink: 'https://wa.me/919876543210?text=Hello%20RajaRajeswari%20Dental%20Hospital',
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Doctors', href: '/doctors' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const stats = [
  { label: 'Years of Service', value: '20+' },
  { label: 'Patients Treated', value: '10,000+' },
  { label: 'Dental Specialists', value: '15+' },
  { label: 'Treatments Offered', value: '25+' },
]

export const trustBadges = [
  '20+ Years Experience',
  '10,000+ Happy Patients',
  '15+ Specialists',
  'NABH Accredited',
]

export const whyChooseUs = [
  {
    title: 'Advanced Technology',
    description:
      'Digital intraoral scanners, low-radiation imaging, and precision-guided treatment planning.',
  },
  {
    title: 'Experienced Doctors',
    description:
      'A multi-specialty team with decades of combined experience in complex and routine dental care.',
  },
  {
    title: 'Affordable Pricing',
    description:
      'Transparent treatment plans with clear estimates and payment options suitable for families.',
  },
  {
    title: 'Hygienic Environment',
    description:
      'Strict sterilization protocols and globally accepted infection-control standards in every operatory.',
  },
]

export const certificationBadges = ['NABH Accredited', 'ISO Certified']

export const services = [
  {
    name: 'General Dentistry',
    description: 'Routine exams, fillings, and oral health maintenance for every age group.',
    category: 'Preventive' as const,
  },
  {
    name: 'Orthodontics (Braces & Aligners)',
    description: 'Customized smile alignment with braces and clear aligner solutions.',
    category: 'Cosmetic' as const,
  },
  {
    name: 'Dental Implants',
    description: 'Long-lasting tooth replacement with natural feel and function.',
    category: 'Restorative' as const,
  },
  {
    name: 'Root Canal Treatment',
    description: 'Pain-relieving endodontic care that saves infected natural teeth.',
    category: 'Restorative' as const,
  },
  {
    name: 'Teeth Whitening',
    description: 'Safe, clinic-grade whitening for visibly brighter smiles in fewer sessions.',
    category: 'Cosmetic' as const,
  },
  {
    name: 'Smile Makeover',
    description: 'Comprehensive cosmetic planning to enhance smile aesthetics and confidence.',
    category: 'Cosmetic' as const,
  },
  {
    name: 'Pediatric Dentistry',
    description: 'Gentle, child-friendly dental care focused on growth and prevention.',
    category: 'Preventive' as const,
  },
  {
    name: 'Gum Treatment',
    description: 'Specialized periodontal care for bleeding gums and gum disease control.',
    category: 'Preventive' as const,
  },
  {
    name: 'Dental Crowns & Bridges',
    description: 'Functional and aesthetic restorations for damaged or missing teeth.',
    category: 'Restorative' as const,
  },
  {
    name: 'Wisdom Tooth Extraction',
    description: 'Safe surgical removal with guided post-procedure recovery support.',
    category: 'Surgical' as const,
  },
  {
    name: 'Dentures',
    description: 'Comfortable removable prosthetics designed for natural appearance.',
    category: 'Restorative' as const,
  },
  {
    name: 'Dental X-Ray & Diagnosis',
    description: 'Accurate diagnostics using digital imaging and clinical assessment.',
    category: 'Preventive' as const,
  },
]

export const serviceFilters: ServiceCategory[] = [
  'All',
  'Cosmetic',
  'Restorative',
  'Preventive',
  'Surgical',
]

export const doctors = [
  {
    name: 'Dr. Priya Sharma',
    specialization: 'Orthodontist',
    qualification: 'MDS',
    experience: '12 years experience',
  },
  {
    name: 'Dr. Karthik Rao',
    specialization: 'Implantologist',
    qualification: 'MDS',
    experience: '15 years experience',
  },
  {
    name: 'Dr. Ananya Menon',
    specialization: 'Pediatric Dentist',
    qualification: 'MDS',
    experience: '8 years experience',
  },
  {
    name: 'Dr. Suresh Naik',
    specialization: 'Oral & Maxillofacial Surgeon',
    qualification: 'MDS',
    experience: '10 years experience',
  },
  {
    name: 'Dr. Deepa Krishnan',
    specialization: 'Cosmetic Dentist',
    qualification: 'BDS',
    experience: '9 years experience',
  },
  {
    name: 'Dr. Ramesh Shetty',
    specialization: 'Periodontist',
    qualification: 'MDS',
    experience: '11 years experience',
  },
]

export const testimonials = [
  {
    name: 'Meera K.',
    treatment: 'Smile Makeover',
    area: 'Koramangala',
    rating: 5,
    quote: 'Absolutely amazing results! Dr. Priya transformed my smile completely.',
  },
  {
    name: 'Rajesh T.',
    treatment: 'Dental Implants',
    area: 'Jayanagar',
    rating: 5,
    quote:
      'Best implant specialist in Bengaluru. Pain-free procedure and excellent aftercare.',
  },
  {
    name: 'Nandita S.',
    treatment: 'Braces',
    area: 'HSR Layout',
    rating: 5,
    quote: "My daughter's teeth look perfect now. Very patient and friendly staff.",
  },
  {
    name: 'Arun M.',
    treatment: 'Root Canal',
    area: 'Whitefield',
    rating: 5,
    quote: 'I was scared but they made it completely comfortable. Highly recommend!',
  },
  {
    name: 'Sunita R.',
    treatment: 'Teeth Whitening',
    area: 'Indiranagar',
    rating: 5,
    quote: 'Results in just one session! Very professional clinic.',
  },
  {
    name: 'Kiran B.',
    treatment: 'General Checkup',
    area: 'BTM Layout',
    rating: 5,
    quote: "Clean, hygienic, modern equipment. The best dental clinic I've visited.",
  },
]

export const galleryItems = [
  { title: 'Case 01', category: 'Smile Makeover' as const },
  { title: 'Case 02', category: 'Braces' as const },
  { title: 'Case 03', category: 'Whitening' as const },
  { title: 'Case 04', category: 'Implants' as const },
  { title: 'Case 05', category: 'Smile Makeover' as const },
  { title: 'Case 06', category: 'Braces' as const },
  { title: 'Case 07', category: 'Whitening' as const },
  { title: 'Case 08', category: 'Implants' as const },
]

export const galleryFilters: GalleryCategory[] = [
  'All',
  'Smile Makeover',
  'Braces',
  'Whitening',
  'Implants',
]

export const faqItems = [
  {
    question: 'Is root canal treatment painful?',
    answer:
      'Modern root canal treatment is performed under local anesthesia and is usually no more uncomfortable than a filling. Most patients report relief from pain after treatment.',
  },
  {
    question: 'How much do dental implants cost in Bengaluru?',
    answer:
      'Implant costs vary based on bone condition, implant brand, and restoration type. At consultation, we provide a clear treatment plan and transparent estimate.',
  },
  {
    question: 'Do you accept health insurance?',
    answer:
      'Yes, we support reimbursement documentation and work with select insurance and corporate dental plans. Please contact our desk for policy-specific guidance.',
  },
  {
    question: 'How do I book an appointment online?',
    answer:
      'Use the appointment form on our website, choose treatment and preferred time slot, and our team will call you within two hours to confirm your booking.',
  },
  {
    question: 'What are your clinic working hours?',
    answer: 'We are open Monday to Saturday from 9:00 AM to 8:00 PM and Sunday from 10:00 AM to 2:00 PM.',
  },
  {
    question: 'Do you provide dental care for children?',
    answer:
      'Yes. Our pediatric specialists provide preventive checkups, habit counseling, cavity care, and child-focused dental education for parents.',
  },
  {
    question: 'How long does teeth whitening treatment take?',
    answer:
      'In-clinic whitening usually takes 45 to 60 minutes. Depending on shade goals, your doctor may recommend one or more sessions.',
  },
  {
    question: 'Are braces suitable for adults?',
    answer:
      'Absolutely. Adults can benefit from braces or clear aligners for correction of spacing, crowding, and bite issues at any age.',
  },
  {
    question: 'What hygiene and sterilization protocols do you follow?',
    answer:
      'We follow strict sterilization using autoclaves, disposable barriers, instrument tracking, and infection-control protocols aligned with NABH standards.',
  },
  {
    question: 'Is parking available at the clinic?',
    answer: 'Yes, designated patient parking is available near the hospital entrance with wheelchair-friendly access.',
  },
]

export const blogFilters: BlogCategory[] = [
  'All',
  'Oral Care',
  'Cosmetic',
  'Pediatric',
  'Emergency',
]

export const blogPosts = [
  {
    title: '5 Daily Habits for Healthier Gums',
    author: 'Dr. Deepa Krishnan',
    category: 'Oral Care',
    filterCategory: 'Oral Care' as const,
    date: '08 Feb 2026',
    excerpt:
      'Small daily choices can protect your gums from inflammation and bleeding. Learn practical habits for long-term gum health.',
  },
  {
    title: 'Braces vs Clear Aligners: Which Is Right for You?',
    author: 'Dr. Priya Sharma',
    category: 'Cosmetic',
    filterCategory: 'Cosmetic' as const,
    date: '18 Jan 2026',
    excerpt:
      'Understand comfort, treatment duration, maintenance, and cost differences before choosing your smile alignment plan.',
  },
  {
    title: 'When Should You Get a Dental Implant?',
    author: 'Dr. Karthik Rao',
    category: 'Restorative',
    filterCategory: 'Emergency' as const,
    date: '03 Dec 2025',
    excerpt:
      'Missing teeth can affect your bite and confidence. This guide explains when implants are recommended and what to expect.',
  },
  {
    title: 'Common Myths About Root Canal Treatment Debunked',
    author: 'Dr. Suresh Naik',
    category: 'General',
    filterCategory: 'Pediatric' as const,
    date: '27 Nov 2025',
    excerpt:
      'Root canal therapy is often misunderstood. We break down common myths and explain why modern treatment is safe and effective.',
  },
]

export const quickServiceLinks = [
  'General Dentistry',
  'Orthodontics',
  'Dental Implants',
  'Root Canal Treatment',
  'Teeth Whitening',
  'Pediatric Dentistry',
  'Wisdom Tooth Extraction',
  'Dental Crowns & Bridges',
]
