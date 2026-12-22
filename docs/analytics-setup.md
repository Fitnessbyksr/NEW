# Enquiry tracking - what to do in Google Analytics

The website now sends these events to Google Analytics (property G-KC9K0EZBHC):

| Event | When it fires | Extra detail |
|---|---|---|
| `generate_lead` | Contact form or online coaching application is sent | `form_type` (contact_form / online_coaching_application), `lead_interest` (what they picked) |
| `whatsapp_click` | Any WhatsApp button or link is tapped | `link_location` (floating_button, footer, contact_page, page_content) |
| `phone_click` | Phone number tapped | `link_location` |
| `email_click` | Email address tapped | `link_location` |
| `consultation_click` | A "Book a free consultation" button is clicked | `button_text` |
| `sign_up` | Someone signs up for the free 5-day guide | `method` = free_5_day_guide |

## One-off setup (5 minutes, after the site is published)
1. Go to analytics.google.com and open the FitnessbyKSR property.
2. Admin (cog, bottom left) > Data display > **Events**. The events appear here within 24-48 hours of real visitors using them.
3. Next to `generate_lead`, `whatsapp_click` and `phone_click`, switch on **Mark as key event**.
4. Optional: Admin > Custom definitions > Create custom dimension for `form_type`, `link_location` and `lead_interest` (scope: Event), so you can see them in reports.

## Where to see results
Reports > Engagement > **Pages and screens**, add the "Key events" column: shows which pages lead to enquiries.
Reports > Acquisition > **Traffic acquisition**: shows whether enquiries come from Google, social media, etc.

## Cookies
Analytics cookies are only set when a visitor clicks Accept on the cookie banner (UK law). Visitors who decline are not tracked, so the numbers will be lower than real visits. That is normal.
