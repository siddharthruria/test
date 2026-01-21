
import { generate } from '../services/generateService'
import { sendMail } from '../mailer/mailer'

const customers = Array.from({ length: 10 }).map((_, i) => ({
  name: `Customer ${i + 1}`,
  email: `customer${i + 1}@example.com`
}))

export function runMonthlyBatch(documentId: string) {
  for (const customer of customers) {
    const doc = generate(documentId, { name: customer.name })
    sendMail(customer.email, doc.pdf)
  }
}
