# HanuMade Coffee & Tea: Shopify Email Flows (ready-to-paste copy)

Prepared Thu Dec 17, 2026 (CT). **Drafts only. Nothing is turned on or sent.** Turn these on only after the store contact/sender email is hello@hanumadecoffee.com and Shopify Payments is active, then check them in the test order.

Rules: honest wording, no urgency, no countdown, no discount in recovery emails, no "small batch", no "Swiss Water", no health claims, "$45 or more", sender and reply-to **hello@hanumadecoffee.com**.

## A. Recover abandoned checkout (Shopify Messaging → Automations)
**Setup:** Settings → Notifications: sender email = hello@hanumadecoffee.com. Messaging → Automations → Recover abandoned checkout → edit email → timing: about 4 hours after abandonment (per the conversion checklist). One email only. Marketing consent: Shopify sends recovery only to eligible checkouts; keep default eligibility.

**Subject:** Your HanuMade cart is saved
**Preview text:** Pick up where you left off whenever you're ready.

> Hi {{ customer.first_name | default: "there" }},
>
> You left a few things in your cart at HanuMade Coffee & Tea. We saved them for you.
>
> {{ checkout items block }}
>
> [Return to your cart]
>
> Shipping is $6.95 flat, and free on orders of $45 or more. Two bags of coffee get 10% off.
>
> Questions about a coffee, tea or brewing? Just reply to this email and we'll help.
>
> Thanks,
> HanuMade Coffee & Tea
> hanumadecoffee.com

Footer: keep Hanuma's phone number and street address out of the email. Keep Shopify's unsubscribe link.

## B. Post-purchase brewing and reorder sequence (3 emails)
Shopify Email or Shopify Messaging automations, triggered by order events. Don't turn on until launch.

### Email 1: Day 0–1 after order ("Thank you and brew prep")
**Trigger:** Order created (or use the order confirmation plus this as a follow-up the next day).
**Subject:** Thanks for your order: here's how to get the best cup
**Preview:** A few brewing basics while your order is on its way.

> Hi {{ customer.first_name | default: "there" }},
>
> Thank you for ordering from HanuMade Coffee & Tea. While your order is on its way, here are a few basics that make a real difference:
>
> - **Grind just before brewing** if you can. Whole bean keeps its flavor longer.
> - **Use a scale** if you have one. Ratios matter more than most people think.
> - **Start with our ratios:** pour-over 1:15, French press 30 g to 450 g, cold brew 1:8.
>
> Our brew guides and the free brew calculator are in the Journal: hanumadecoffee.com/blogs/journal
>
> Questions? Reply to this email or write to hello@hanumadecoffee.com.
>
> HanuMade Coffee & Tea

### Email 2: Day 5 after delivery ("Dial it in")
**Trigger:** 5 days after delivery (fallback: 10 days after order if delivery status isn't available).
**Subject:** How did your first cup turn out?
**Preview:** Quick fixes if it tasted sour or bitter.

> Hi {{ customer.first_name | default: "there" }},
>
> We hope your first cups have been good. If something tasted off, these fixes usually help:
>
> - **Sour or thin:** grind a little finer, or brew a little longer.
> - **Bitter or harsh:** grind a little coarser, or use slightly cooler water.
> - **Weak:** use a bit more coffee for the same water.
>
> If you'd like help dialing in your brew, just reply and tell us what you're brewing with and how it tasted. A real person reads every reply.
>
> HanuMade Coffee & Tea

### Email 3: Day 21 after delivery ("Reorder or subscribe")
**Trigger:** 21 days after delivery. Test day 21 vs day 28 later and keep the better one. Skip anyone who already reordered or subscribed.
**Subject:** Running low? Here's an easy way to restock
**Preview:** Reorder your favorite, or subscribe and save 15%.

> Hi {{ customer.first_name | default: "there" }},
>
> If your bag is getting low, reordering takes a minute: [Shop again]
>
> Two ways to save:
> - **Two bags of coffee:** 10% off, with free shipping at $45 or more.
> - **Subscribe & save 15%:** your coffee or tea arrives on your schedule. Skip, pause or cancel any time.
>
> Want to try something new? The "Find your cup" matcher in our Journal suggests a coffee or tea in 3 taps.
>
> Thanks for being here,
> HanuMade Coffee & Tea

**Before turning on Email 3:** confirm the Subscriptions app is live so the 15% line is true. If it isn't live yet, remove the Subscribe line.

## Checks before enabling
- [ ] Sender and reply-to are hello@
- [ ] Links open the right pages on the live store
- [ ] Prices and offers match the site
- [ ] Test send to hello@ and review on a phone
- [ ] Hanuma approves the copy
