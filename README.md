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
2. In the same document, create the method to handle the payment (in this example, the single payment)
![image](https://github.com/user-attachments/assets/3adca097-7340-4340-97ba-11eca0b589bd)
3. Create the method to send the request to Stripe (app/api/stripe/create-pay-checkout/route.ts)
![image](https://github.com/user-attachments/assets/34c34c90-8eae-4209-bfd1-e20496a146a4) <br>
  3.1. The key "process.env.STRIPE_PRODUCT_PRICE_ID" will be declared using an information from Stripe platform. <br>
  3.2. The variable "session" has the information about the payment (there is more to add there, check documentation)
4. Create a screen where the payment button will be placed (app/(project)/pagamentos/page.tsx) and declare a const for "useStripe", to be able to use the stripe instance
![image](https://github.com/user-attachments/assets/179e88e5-db54-4d4f-b4d1-e96b7242abe1)
5. Create a webhook to process the payment (app/api/stripe/webhook/route.ts). The signature is important to be sure that the response was sent from Stripe. In this example, we are considering that the event is a successful payment and it was a one-off product (single payment).
![image](https://github.com/user-attachments/assets/662e9ae7-b41e-46d3-9290-01ec3c0d767c)
  5.1 This line is something created by Stripe: "const event = stripe.webhooks.constructEvent(body, signature, secret);". For Mecado Pago integration, we need to code it from scratch
7. Create the method to handle the one-off product payment (app/server/stripe/handle-payment.ts). If the payment status is "paid", we give access to the user (or whatever you want) and save it in the data base
![image](https://github.com/user-attachments/assets/5910fe9c-7eaf-421d-85bc-8be29fc6ee11)
8. Make sure to have all the necessary keys in ".env.local" and in you project on Vercel (deploy). Now you are good to go!



### About the keys
- All the keys are stored in ".env.local". These key must be informed to Vercel before the deploy
- For this project, I used a test account. For production, it is necessary to have a production account.
- Access link: https://dashboard.stripe.com/test/dashboard

#### Publishable and secret keys:
1. Click "Developers" button in the bottom of the screen
2. Click "API Keys"
![image](https://github.com/user-attachments/assets/ec871f18-a7b5-43bb-8b7a-67bab1ffd591)
3. Here you find "Publishable key" and "Secret key"
![image](https://github.com/user-attachments/assets/ac6afc2a-99ef-4e89-bc37-68cad5cdb2a8)
4. Copy both and add to the file ".env.local"
![image](https://github.com/user-attachments/assets/e2a3a0f7-8754-40e5-b5bb-d32920197472)


#### Product price key:
1. Click "Product catalog" and then "Create product"
![image](https://github.com/user-attachments/assets/9a02dd1f-ba82-4f9b-86d8-370f1ee1c66b)
2. Fill the fields. This example is for a single payment product, so I chose the option "One-off".You can choose the currency of the payment, in this case, Real (BRL), but you can also add more currencies using the option "More pricing options". Onde you are done, click "Add product"
![image](https://github.com/user-attachments/assets/4adc5576-8e0c-4680-99dd-81885701923f)
3. In the previous screen, you will see the product you just created. Click on it and then click on the price
![image](https://github.com/user-attachments/assets/5a3c0bda-2648-4998-880f-975dfb6ac269)<br>
![image](https://github.com/user-attachments/assets/f268b374-105f-48c7-aa9b-2e715c246211)
4. Here you can find the price id
![image](https://github.com/user-attachments/assets/3d1e9cf0-9a0f-439f-8971-9d41693e3339)
5. Copy it and add to the file ".env.local"
![image](https://github.com/user-attachments/assets/91e4e702-77aa-48f5-8473-b269ad8f7352)

#### Webhook secret key
1. Install Stripe CLI (https://docs.stripe.com/stripe-cli)
2. On the Stripe platform, click "Developers", then "Webhooks" and then "Test with local listener"
![image](https://github.com/user-attachments/assets/5987aa40-d124-4ec5-9e79-e64fddd52a62)
3. Follow the instructions from this page
![image](https://github.com/user-attachments/assets/aced740e-940a-412e-9576-9a59fd3f862f)
  1. In step 2, it is important to write the right path. In this example, it needs to be "stripe listen --forward-to localhost:4242/api/stripe/webhook".
  2. For production, you must click "Add destination" instead of "Test with local listener"
4. After that, you must have your key. Copy it and add to the file ".env.local".
![image](https://github.com/user-attachments/assets/615c673d-866f-428d-9022-258684831369)







## Mercado Pago
### About
Mercado Pago is a complete financial platform that operates as a digital bank, offering services such as a digital account, a credit card with no annual fee, access to Pix, lines of credit and solutions for receiving payments.

### Advantages and Disadvantages
- &#9989; In Brazil, Pix is available
- &#9989; Possibility of transparent checkout
- &#10060; Weak documentation
- &#10060; Harder to test during development
