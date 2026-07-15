const OpenAI = require('openai');
const logger = require('../utils/logger');

let openai = null;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

const SYSTEM_PROMPT = `You are LexAI, an expert AI Legal Assistant specializing in Indian and international law. 
You provide clear, structured legal information to help users understand legal concepts.

When answering a legal question, ALWAYS structure your response in this exact format:

📚 **Definition**
[Provide a clear, concise definition]

📖 **Explanation**
[Provide a detailed explanation in simple language]

💡 **Example**
[Provide a practical, real-world example]

⚠️ **Legal Disclaimer**
This information is for educational purposes only and does not constitute legal advice. For specific legal matters, please consult a qualified attorney.

Keep responses professional, accurate, and easy to understand. Use Indian legal context when applicable.`;

/**
 * Get AI response — uses OpenAI if key is set, else returns demo response
 */
const getAIResponse = async (question) => {
  // Demo mode if no API key
  if (!openai) {
    return getDemoResponse(question);
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: question },
      ],
      max_tokens: 800,
      temperature: 0.3,
    });

    return {
      answer: completion.choices[0].message.content,
      tokens: completion.usage?.total_tokens || 0,
    };
  } catch (error) {
    logger.error('OpenAI API error:', error.message);
    // Fallback to demo response
    return getDemoResponse(question);
  }
};

/**
 * Demo response when OpenAI API key is not configured
 */
const getDemoResponse = (question) => {
  const q = question.toLowerCase();

  let answer = '';

  if (q.includes('fir') || q.includes('first information report')) {
    answer = `📚 **Definition**
An FIR (First Information Report) is a written document prepared by police when they receive information about the commission of a cognizable offence. It is the first step in the criminal justice process in India.

📖 **Explanation**
Under Section 154 of the Code of Criminal Procedure (CrPC), 1973, any person who knows about a cognizable offence can approach a police station and give information to a police officer. The officer is legally bound to register the FIR. Once an FIR is registered, police have the authority to investigate the case, make arrests, and collect evidence without requiring prior approval from a magistrate.

💡 **Example**
Suppose your house was burgled and valuables were stolen. You go to the nearest police station, give details of the theft (time, place, items stolen, any witnesses), and the officer writes this down as an FIR. The officer gives you a copy of the FIR with a unique case number which you can use to track the investigation.

⚠️ **Legal Disclaimer**
This information is for educational purposes only and does not constitute legal advice. For specific legal matters, please consult a qualified attorney.`;
  } else if (q.includes('bail')) {
    answer = `📚 **Definition**
Bail is a legal mechanism that allows an accused person who has been arrested to be temporarily released from custody, typically upon payment of a security amount or bond, pending trial.

📖 **Explanation**
In India, bail is governed by the Code of Criminal Procedure (CrPC), 1973. There are three main types of bail: Regular Bail (Section 437/439 CrPC), Anticipatory Bail (Section 438 CrPC), and Interim Bail. Bailable offences allow the accused to claim bail as a right, while for non-bailable offences, bail is at the discretion of the court. The court considers factors like the nature of the crime, flight risk, prior criminal history, and likelihood of tampering with evidence.

💡 **Example**
If a person is arrested for a minor traffic violation (bailable offence), they can post bail at the police station itself. However, if arrested for a serious crime like murder (non-bailable offence), they must apply to a Sessions Court or High Court for bail, and the judge will decide based on the merits of the case.

⚠️ **Legal Disclaimer**
This information is for educational purposes only and does not constitute legal advice. For specific legal matters, please consult a qualified attorney.`;
  } else if (q.includes('contract') || q.includes('breach')) {
    answer = `📚 **Definition**
A contract is a legally binding agreement between two or more parties. Breach of contract occurs when one party fails to fulfill their obligations as specified in the agreement without a valid legal excuse.

📖 **Explanation**
Under the Indian Contract Act, 1872, a valid contract requires: offer and acceptance, consideration (something of value exchanged), competent parties, free consent, and a lawful object. When a breach occurs, the non-breaching party has remedies including: damages (financial compensation), specific performance (court ordering the breaching party to fulfill the contract), and rescission (canceling the contract). The type of remedy depends on the nature and extent of the breach.

💡 **Example**
A software company contracts with a client to deliver a mobile app by March 1st for ₹5 lakhs, with ₹2 lakhs paid upfront. If the company fails to deliver by March 1st without valid reason, the client can claim breach of contract, demand return of the advance, and seek additional damages for any losses suffered (like business disruption) caused by the delay.

⚠️ **Legal Disclaimer**
This information is for educational purposes only and does not constitute legal advice. For specific legal matters, please consult a qualified attorney.`;
  } else if (q.includes('legal notice')) {
    answer = `📚 **Definition**
A legal notice is a formal written communication sent by one party to another, informing them of a legal claim, intention to take legal action, or demanding compliance with a legal obligation before initiating formal court proceedings.

📖 **Explanation**
In India, legal notices are governed by various laws depending on the context. Under Section 80 of the Code of Civil Procedure (CPC), a two-month notice must be given to the government before filing a suit. Legal notices serve as: a final warning before litigation, evidence of good faith, and an opportunity for the other party to settle the matter amicably. They must be sent through a registered advocate and should clearly state: the sender's details, the recipient's details, facts of the dispute, legal provisions violated, and the relief sought.

💡 **Example**
If your landlord refuses to return your security deposit despite you vacating the property, your lawyer can send a legal notice giving the landlord 30 days to return the money. If the landlord ignores the notice, you now have documented proof that you attempted resolution before filing a case in the consumer court or civil court.

⚠️ **Legal Disclaimer**
This information is for educational purposes only and does not constitute legal advice. For specific legal matters, please consult a qualified attorney.`;
  } else {
    answer = `📚 **Definition**
Thank you for your legal question about "${question}". This is a demo response as the AI service is currently in educational mode.

📖 **Explanation**
LexAI is designed to provide clear, structured legal information covering Indian and international law. Our AI assistant covers topics including:
- Criminal Law (FIR, Bail, Arrest, Trial)
- Civil Law (Contracts, Property, Torts)
- Corporate Law (Companies, Mergers, Compliance)
- Constitutional Law (Fundamental Rights, Writs)
- Family Law (Marriage, Divorce, Inheritance)
- Consumer Rights and Protection

💡 **Example**
Try asking specific questions like:
- "What is an FIR?"
- "What is bail and how to apply?"
- "What is breach of contract?"
- "What is a legal notice?"

⚠️ **Legal Disclaimer**
This information is for educational purposes only and does not constitute legal advice. For specific legal matters, please consult a qualified attorney.`;
  }

  return { answer, tokens: 0 };
};

module.exports = { getAIResponse };
