# Hackathon Demo Kit

![Editable demo plan and rehearsal timer](docs/preview.png)

Plan and time a hackathon walkthrough, then export a Markdown checklist your team can rehearse from.

[Open the live planner](https://skdas20.github.io/hackathon-demo-kit/) · [Rehearsal guide](docs/rehearsal.md)

## How do I rehearse a demo in three minutes?

Open the planner, replace the sample talking points, and start rehearsal. The default plan allocates 30 seconds to the problem, 90 to the walkthrough, 45 to the result, and 15 to the close. Change the timings to match your event rules.

## Features

- Four editable segments with timed handoffs.
- Field for a fallback plan if a demo dependency fails.
- Local draft storage and a Markdown download.
- Plain HTML, CSS, and JavaScript with no runtime packages.

## How do I run or deploy my own copy?

Use this template on GitHub, clone the new repo, then run `npm run build` with Node.js 24. Serve `out/` with a local static server or deploy that directory on your preferred static host.

## FAQ

**Where does the plan go?** It stays in your browser storage unless you export it. The demo does not upload it.

**How do I hide the credit?** Uncheck **Show template credit** in the footer. That also removes the line from future exports. Please keep the credit if you can.

**Can I submit this as my hackathon project?** This kit helps you practice a demo. Check your event’s rules before using it or any external code as part of an entry.

## Built with this template

- [Live rehearsal planner](https://skdas20.github.io/hackathon-demo-kit/) uses the included example.

[MIT](LICENSE)
