# Christmasified

Website, registration script and printable tokens for Saturday 26 December 2026 at Tribal Brew Daily, Mysuru.
This folder is separate from the Hobby Place site around it. Nothing outside this folder was changed.

| What | Where |
|---|---|
| The website | `site/` (open `site/index.html` in a browser to see it) |
| UPI ID and form links | `site/event.js` |
| The 3D story, ready to use | `site/story.js` (made from `story source/`, only needed to change the 3D scenes) |
| The words of the story | `site/index.html` |
| Coffee tokens to print | `Coffee tokens.pdf` (A4, 5 sheets: 40 coffee, 40 coffee + snack, 20 winner) |
| Copy of the form's script | `registration.gs` |

## The live site

https://christmasified.onrender.com (Render, static site, from github.com/creashava/chrismastified). Pushing to `main` updates it in about a minute.

## The 3D story

"Half a Song" is a pop-up book. Scrolling turns the pages, tapping plays with the paper pieces, and dragging sideways looks around it.
On the last page the visitor types a first name and steps into the photo. The name stays on their device until they open the form, where it is already filled in.

- To see the printed version on any computer, add `?story=print` to the address. Phones with reduced motion or data saver on, or without 3D graphics, get it by themselves.
- To force the 3D version, add `?story=3d`.
- The song and all sounds are written in code. Nothing is licensed from anyone else, and it only plays when someone presses "Play the song".
- 3D library: three.js, MIT licence (its notice is inside `story.js`).

## Google links (sign in as taranga.connect@gmail.com)

- Form to share: https://docs.google.com/forms/d/e/1FAIpQLSd6CRCQPx7SA6O6MZvCtvilbCsUnhFF6KzjOFQYfYDX2SYCBA/viewform
- Edit the form: https://docs.google.com/forms/d/1MXhWIDdQkzRB5H3-lStkuuO_LBIzP4artVsEHKb-9u8/edit
- Registrations: https://docs.google.com/spreadsheets/d/1XBg3U-FRWNLwXi4SpzRRcH3pqMy5zyCWyysUmfGb3Vc/edit
- Script: https://script.google.com/home/projects/1CM5eP442LaMytXIXB3KP4mUVu8ydZsEb9Q7T4_qJgVG_kOC8YF3wX2_h/edit

## How payment, tickets and tokens work

1. Free entry: the ticket is emailed straight away.
2. Paid pass: the person pays by the QR (₹199 or ₹299 is already filled in) and enters the 12-digit UPI reference in the form. The sheet shows **Check ₹199** or **Check ₹299** and no ticket is sent yet.
3. Divya opens her PhonePe history and finds that reference (UTR).
4. In the sheet she types the amount she actually received in **Amount received**, then ticks **Divya approves**.
   - Right amount and a tick: Payment turns to **Paid** and the ticket is emailed by itself.
   - No tick: nothing is sent, even if someone types Paid.
   - Too little, no amount, or a reference already used: the tick clears itself, the sheet says why, and nothing is sent.
   - To refuse, set **Payment** to **Cancelled**.
   - A ticket that has been emailed cannot be taken back by removing the tick.
5. Never go by a screenshot. Screenshots can be faked, so only trust the PhonePe or bank history.
6. At the door, find the ticket in the sheet. **The whole code must match, including the last four characters** (FREE-001-K7Q4). Tick **Checked in**; if it is already ticked, someone has used that ticket. For a paid pass, hand over a printed token and tick **Coffee token given**.

Every hour the script emails taranga.connect@gmail.com if new payments are waiting for Divya.

### When "Ticket email" says something else

- **Held: ...** A free ticket the script did not trust: an odd name, the same person twice, or more than 6 tickets to one email. If it is genuine, type **Send** in that cell.
- **Waiting: last emails of the day are kept for paid tickets.** Gmail allows about 100 emails a day, and the last 30 are kept for people who paid. The rest go out by themselves the next day. The person can still be checked in by name.
- To send a ticket again, type **Send** over the "Sent ..." text.

The form and the website stop taking registrations on 26 December at 8 PM, when the event ends. To change that, edit `closes` in the script and in `site/event.js`.
The tab **Counts for the cafe** counts coffees and snacks for paid passes only, and shows how many payments are still to check.

## If a price changes

A new price needs a new QR picture, because the amount is inside it. Change `PASS` and `QR` in the script and run `setup` once: it updates the form and the sheet. Then change the prices in `site/index.html`, `site/script.js` and `site/event.js`, and the picture in `site/assets/`.

## If the UPI ID changes

Change `site/event.js`, the two pictures `site/assets/pay-199.png` and `pay-299.png`, and the two pictures in the form.

## Do not rename

The sheet's column titles, the form's question titles, the tab names or the three pass options. The script finds them by name.

## Assumptions to check

- The address comes from the café's Google Maps listing.
- "Cold Coffee" on the list was written as "of cold coffee" in the notes. It may be "OG Cold Coffee".
