# RANAN scheduling workflow

The original Arabic voice receptionist was documented in the recovered RANAN
presentation. The documented call path was a clinic number via SIP trunk,
Asterisk, an Arabic voice agent, n8n webhooks, and Google Calendar and Sheets.
The original presentation and operational configuration remain outside this
repository.

The public reconstruction implements the scheduling tool boundary in memory.
Availability lists unbooked demo slots, booking returns a reference and removes
the slot, and cancellation returns it to availability. The browser includes
Arabic confirmation text.

References identify demo bookings within a single page session. This prototype
uses no real caller data, audio, accounts, or external services. The original
telephony runtime and workflow exports remain unrecovered.
