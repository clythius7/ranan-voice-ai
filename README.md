# RANAN

**Reconstructed prototype**

An Arabic clinic receptionist concept demonstrated through appointment availability, booking, and cancellation.

The recovered presentation describes SIP → Asterisk → Arabic voice agent → n8n → Google Calendar and Sheets. This browser simulation reproduces the scheduling workflow. Live voice, telephony, and external integrations were not exercised.

## Run the demo

Requires Node.js 24+ and Python 3 for the local demo server. From this repository, run:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory demo
```

Open http://127.0.0.1:8000 or view the [portfolio demo](https://clythius7.github.io/projects/ranan-voice-ai/).

## Run the tests

```sh
node --test tests/*.test.mjs
```

See [project notes](docs/engineering.md) for the architecture and scope.
