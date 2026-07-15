require('dotenv').config({ path: '../.env' });
const { sequelize } = require('../config/database');
const User = require('../models/User');
const Article = require('../models/Article');
const logger = require('../utils/logger');

const seedData = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Connected to database for seeding...');

    await sequelize.sync({ force: true });
    logger.info('Database tables created.');

    // Create admin user
    const admin = await User.create({
      name: 'LexAI Admin',
      email: 'admin@lexai.com',
      password: 'Admin@123456',
      role: 'admin',
    });

    // Create a lawyer user
    const lawyer = await User.create({
      name: 'Adv. Priya Sharma',
      email: 'lawyer@lexai.com',
      password: 'Lawyer@123456',
      role: 'lawyer',
    });

    // Create a regular user
    await User.create({
      name: 'Rahul Kumar',
      email: 'user@lexai.com',
      password: 'User@123456',
      role: 'user',
    });

    // Seed articles
    const articles = [
      {
        title: 'Understanding FIR: First Information Report in India',
        category: 'Criminal Law',
        content: `An FIR (First Information Report) is a written document prepared by the police when they receive information about the commission of a cognizable offence. It is the first step in the criminal justice process in India.

## What is an FIR?

Under Section 154 of the Code of Criminal Procedure (CrPC), 1973, when information relating to the commission of a cognizable offence is given to an officer in charge of a police station, the officer shall reduce it to writing.

## Key Features of FIR

1. **Must be registered**: Police are legally bound to register an FIR for cognizable offences
2. **Free of cost**: Registration of FIR is free
3. **Copy entitlement**: The informant is entitled to get a free copy of the FIR
4. **Starts investigation**: Police can begin investigation immediately after FIR

## Types of Offences

- **Cognizable offences**: Police can arrest without warrant (murder, robbery, rape)
- **Non-cognizable offences**: Police need court permission to arrest (cheating, assault)

## Zero FIR

A Zero FIR can be filed at any police station regardless of jurisdiction. The police station that receives the complaint must forward it to the relevant police station.

## What to do if Police Refuse to Register FIR?

1. Approach the Superintendent of Police
2. File a complaint under Section 156(3) CrPC to a Magistrate
3. Send complaint by post to the SP of the district`,
        excerpt: 'An FIR is a written document prepared by police when they receive information about a cognizable offence. Learn about your rights and how to file an FIR.',
        author_id: admin.id,
        read_time: 8,
        tags: ['FIR', 'Criminal Law', 'Police', 'CrPC'],
      },
      {
        title: 'Bail in India: Types, Process, and Your Rights',
        category: 'Criminal Law',
        content: `Bail is a legal mechanism that allows an accused person to be temporarily released from custody pending trial. Understanding bail is essential for anyone involved in criminal proceedings.

## Types of Bail

### 1. Regular Bail (Section 437/439 CrPC)
Applied for after arrest. For bailable offences, bail is a right. For non-bailable offences, it is at the court's discretion.

### 2. Anticipatory Bail (Section 438 CrPC)
Applied for in anticipation of arrest. The person fears they may be arrested and seeks protection beforehand.

### 3. Interim Bail
Temporary bail granted for a short period while the regular bail application is pending.

## Factors Considered for Bail

Courts consider:
- Nature and gravity of the accusation
- Antecedents of the accused
- Possibility of fleeing justice
- Safety of the community
- Likelihood of tampering with evidence

## Bail Conditions

Courts may impose conditions such as:
- Surrendering passport
- Reporting to police station periodically
- Not contacting witnesses
- Staying within jurisdiction`,
        excerpt: 'Everything you need to know about bail in India — types of bail, the application process, and your legal rights as an accused person.',
        author_id: lawyer.id,
        read_time: 10,
        tags: ['Bail', 'Criminal Law', 'Anticipatory Bail', 'CrPC'],
      },
      {
        title: 'Contract Law Essentials: Formation, Breach, and Remedies',
        category: 'Corporate Law',
        content: `The Indian Contract Act, 1872 governs contracts in India. A contract is an agreement enforceable by law. Understanding contract fundamentals is crucial for business and personal dealings.

## Essential Elements of a Valid Contract

1. **Offer**: A definite proposal to do or not do something
2. **Acceptance**: Unconditional and absolute acceptance of the offer
3. **Consideration**: Something of value exchanged between parties
4. **Competent Parties**: Parties must be 18+ years, of sound mind, not disqualified by law
5. **Free Consent**: No coercion, undue influence, fraud, or misrepresentation
6. **Lawful Object**: The purpose must not be illegal or against public policy

## Types of Contracts

- **Express Contract**: Terms explicitly stated (oral or written)
- **Implied Contract**: Terms derived from conduct of parties
- **Void Contract**: Never legally binding (e.g., contract with minor)
- **Voidable Contract**: Valid until one party exercises the right to void it

## Breach of Contract

A breach occurs when one party fails to perform their contractual obligations. Types:
- **Actual Breach**: Failure to perform on the due date
- **Anticipatory Breach**: Declaration of intent not to perform before due date

## Remedies for Breach

1. **Damages**: Financial compensation for losses suffered
2. **Specific Performance**: Court orders the breaching party to fulfill obligations
3. **Injunction**: Court prohibits a party from doing something
4. **Rescission**: Contract is canceled and parties restored to original position`,
        excerpt: 'A comprehensive guide to contract law in India covering formation, essential elements, types of breach, and available legal remedies.',
        author_id: lawyer.id,
        read_time: 12,
        tags: ['Contract', 'Corporate Law', 'Breach', 'Indian Contract Act'],
      },
      {
        title: 'Understanding GST: A Complete Guide for Businesses',
        category: 'Tax Law',
        content: `Goods and Services Tax (GST) is a comprehensive, multi-stage, destination-based tax levied on every value addition. It was implemented in India on July 1, 2017, replacing multiple indirect taxes.

## Key Features of GST

1. **Dual Structure**: Central GST (CGST) and State GST (SGST) for intra-state; IGST for inter-state
2. **Input Tax Credit**: Businesses can claim credit for taxes paid on inputs
3. **Threshold Exemption**: Businesses with turnover below ₹40 lakhs (₹20 lakhs for services) are exempt
4. **Multiple Tax Slabs**: 0%, 5%, 12%, 18%, 28%

## GST Registration

Mandatory for:
- Businesses with annual turnover exceeding the threshold
- Interstate suppliers
- E-commerce operators
- Non-resident taxable persons

## GST Returns

Registered businesses must file:
- **GSTR-1**: Monthly/quarterly outward supplies
- **GSTR-3B**: Monthly summary return
- **GSTR-9**: Annual return`,
        excerpt: 'A complete guide to GST in India — registration requirements, tax slabs, input tax credit, and return filing obligations for businesses.',
        author_id: admin.id,
        read_time: 15,
        tags: ['GST', 'Tax Law', 'Business', 'Taxation'],
      },
      {
        title: 'Intellectual Property Rights: Patents, Trademarks, and Copyrights',
        category: 'Intellectual Property Law',
        content: `Intellectual Property (IP) refers to creations of the mind — inventions, literary and artistic works, designs, symbols, names, and images used in commerce. India has comprehensive IP laws aligned with international standards.

## Types of Intellectual Property

### Patents
- Protects inventions for 20 years
- Must be novel, non-obvious, and industrially applicable
- Governed by the Patents Act, 1970

### Trademarks
- Protects brand names, logos, slogans
- Valid for 10 years, renewable indefinitely
- Governed by the Trade Marks Act, 1999

### Copyrights
- Protects literary, artistic, musical works automatically upon creation
- Valid for 60 years after the author's death
- Governed by the Copyright Act, 1957

### Trade Secrets
- Confidential business information (formulas, processes, customer lists)
- Protected through NDAs and confidentiality agreements

## How to Register a Trademark

1. Conduct trademark search
2. File application with IP India
3. Examination by the Trademark Registry
4. Publication in the Trademark Journal
5. Grant of registration (if no opposition)`,
        excerpt: 'Understanding patents, trademarks, copyrights, and trade secrets in India — how to protect your intellectual property and enforce your rights.',
        author_id: lawyer.id,
        read_time: 11,
        tags: ['IPR', 'Patent', 'Trademark', 'Copyright', 'Intellectual Property'],
      },
      {
        title: 'Cyber Laws in India: IT Act 2000 and Digital Crimes',
        category: 'Cyber Law',
        content: `The Information Technology Act, 2000 (IT Act) is the primary legislation governing cyber crimes and electronic commerce in India. The IT (Amendment) Act, 2008 significantly expanded its scope.

## Key Provisions of IT Act 2000

### Section 43: Damage to Computer Systems
Unauthorized access, downloading data, introducing viruses — civil liability up to ₹1 crore.

### Section 66: Hacking
Imprisonment up to 3 years and/or fine up to ₹5 lakhs.

### Section 66A (Struck Down)
Was used for online speech — declared unconstitutional by Supreme Court in Shreya Singhal v. Union of India (2015).

### Section 66B: Receiving Stolen Computer Resources
Imprisonment up to 3 years and/or fine up to ₹1 lakh.

### Section 66C: Identity Theft
Imprisonment up to 3 years and/or fine up to ₹1 lakh.

### Section 66D: Cheating by Personation (Online)
Imprisonment up to 3 years and/or fine up to ₹1 lakh.

### Section 67: Publishing Obscene Material Online
Imprisonment up to 3 years and fine up to ₹5 lakhs.

## Data Protection

India's Digital Personal Data Protection Act, 2023 governs:
- Collection and processing of personal data
- Rights of data principals
- Obligations of data fiduciaries
- Cross-border data transfers`,
        excerpt: 'An overview of Indian cyber laws including the IT Act 2000, major cyber crimes, penalties, and the new Digital Personal Data Protection Act 2023.',
        author_id: admin.id,
        read_time: 13,
        tags: ['Cyber Law', 'IT Act', 'Hacking', 'Data Protection', 'Digital Crime'],
      },
    ];

    for (const articleData of articles) {
      await Article.create(articleData);
    }

    logger.info('✅ Database seeded successfully!');
    logger.info('');
    logger.info('Demo Accounts:');
    logger.info('  Admin:  admin@lexai.com  / Admin@123456');
    logger.info('  Lawyer: lawyer@lexai.com / Lawyer@123456');
    logger.info('  User:   user@lexai.com   / User@123456');

    process.exit(0);
  } catch (error) {
    logger.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
