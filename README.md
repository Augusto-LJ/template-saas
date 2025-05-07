# Template SaaS
## About
This is an application meant to be used as a template for any micro SaaS. 

## Features
- Google authentication
- Protected routes
- Integrations with Stripe and Mercado Pago (payment methods)
- Webhooks
- Automatic sending e-mails

## Technologies
- Next.js
- React
- Typescript
- Firebase
- Stripe
- Mercado Pago
- Resend

## General questions
### What is a webhook?
A webhook is an application-to-application communication mechanism where one application can automatically send data to another when a specific event occurs, without the need for an explicit request. It is a form of application integration that allows data to be shared in real time, avoiding the need for constant polling to check for new information.
#### Example:
1. A user clicks on a payment button
2. My application sends a request with some keys to Stripe asking to create a payment
3. Stripe validates the keys. If it's valid, responds with the checkout URL
4. My application Redirects the user to the chekcout URL
5. The user completes the payment or do some payment-related action
6. Stripe receives an event signal (payment completed, payment canceled, payment expired, subscription created, subscription canceled, etc)
7. Stripe let my application know about this action, using an webhook (so my application can give or take away access or send e-mails to the user, for example, depending on the webhook received)

## Stripe
### About
Stripe is a payment processing platform and a financial infrastructure provider that enables businesses to accept online and in-person payments. It offers a suite of tools and services, including payment processing, recurring billing, and multiparty payments.

### Advantages and Disadvantages
- &#9989; Easy to integrate (good API)
- &#9989; Accepts global payments (dollar, euro etc)
- &#9989; Easy to test during development
- &#9989; Possibility of transparent checkout
- &#10060; In Brazil, Pix is not available (Closed beta only)

### Integration
> Note: this is only an example using one payment method. To see others, check the repository
1. Load the Stripe instance in the browser when de component is created (app/(project)/hooks/useStripe.ts)
![image](https://github.com/user-attachments/assets/fa488ff7-7146-4ae0-ada9-74fcf6b5ff8a)<br>
  1.1 The key "process.env.NEXT_PUBLIC_STRIPE_PUB_KEY" will be declared using an information from Stripe platform.
3. In the same document, create the method to handle the payment (in this example, the single payment)
![image](https://github.com/user-attachments/assets/3adca097-7340-4340-97ba-11eca0b589bd)
4. Create the method to send the request to Stripe (app/api/stripe/create-pay-checkout/route.ts)
![image](https://github.com/user-attachments/assets/34c34c90-8eae-4209-bfd1-e20496a146a4) <br>
  3.1. The key "process.env.STRIPE_PRODUCT_PRICE_ID" will be declared using an information from Stripe platform. <br>
  3.2. The variable "session" has the information about the payment (there is more to add there, check documentation)
5. Create a screen where the payment button will be placed (app/(project)/pagamentos/page.tsx) and declare a const for "useStripe", to be able to use the stripe instance
![image](https://github.com/user-attachments/assets/179e88e5-db54-4d4f-b4d1-e96b7242abe1)

### About the keys
- All the keys are stored in ".env.local". These key must be informed to Vercel before the deploy
#### Publishable and secret keys:
1. 

#### Product price key:
1.






## Mercado Pago
### About
Mercado Pago is a complete financial platform that operates as a digital bank, offering services such as a digital account, a credit card with no annual fee, access to Pix, lines of credit and solutions for receiving payments.

### Advantages and Disadvantages
- &#9989; In Brazil, Pix is available
- &#9989; Possibility of transparent checkout
- &#10060; Weak documentation
- &#10060; Harder to test during development
