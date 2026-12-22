export type PartnerCategory = 'telecom' | 'infrastructure'

export type Partner = {
  name: string
  logo: string
  category: PartnerCategory
  description: string
}

export const partnerCategories: {
  key: PartnerCategory
  eyebrow: string
  title: string
  description: string
}[] = [
  {
    key: 'telecom',
    eyebrow: 'Telecom and connectivity',
    title: 'Mobile networks for devices in the field',
    description:
      'Airtel, Vi, BSNL, and Jio represent telecom brands featured in the ILS ecosystem. Connectivity requirements vary by device, location, and service plan; the applicable network arrangements are confirmed for each deployment.',
  },
  {
    key: 'infrastructure',
    eyebrow: 'Networking, infrastructure, and software',
    title: 'The systems behind connected operations',
    description:
      'Cisco, Dell, Microsoft, MySQL, and Web Werks represent technology brands spanning network equipment, computing, business software, databases, and hosting infrastructure.',
  },
]

export const partners: Partner[] = [
  { name: 'Airtel', logo: '/partners/airtel.png', category: 'telecom', description: 'Telecom operator — mobile connectivity for devices and deployments.' },
  { name: 'Vi', logo: '/partners/vi.svg', category: 'telecom', description: 'Telecom operator — mobile network connectivity for field devices.' },
  { name: 'BSNL', logo: '/partners/bsnl.png', category: 'telecom', description: 'Telecom operator — network services across India.' },
  { name: 'Jio', logo: '/partners/jio.svg', category: 'telecom', description: 'Telecom operator — mobile data connectivity for connected devices.' },
  { name: 'Cisco', logo: '/partners/cisco.png', category: 'infrastructure', description: 'Network equipment and connectivity infrastructure.' },
  { name: 'DELL', logo: '/partners/dell.svg', category: 'infrastructure', description: 'Computing and enterprise infrastructure.' },
  { name: 'Microsoft', logo: '/partners/microsoft.svg', category: 'infrastructure', description: 'Business software and cloud platforms.' },
  { name: 'MySQL', logo: '/partners/mysql.svg', category: 'infrastructure', description: 'Database systems for business applications.' },
  { name: 'Web Werks', logo: '/partners/web-werks.png', category: 'infrastructure', description: 'Data centre and hosting infrastructure.' },
]
