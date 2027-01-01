# Formulas of the Notion workspace

These belong to the databases in [notion-setup.md](notion-setup.md). A copied workspace already has them.

Replace Part A, Part B, Person A and Person B with your own names, exactly as they are written in the options. A forgotten name shows no error: the list just stays empty, or names the wrong person. These formulas hold names or addresses:

| Database | Fields |
| --- | --- |
| Ideas | Waiting for, Journey, Go to |
| Milestones | Part A, Part B, Go to |
| Places | Progress |
| Cards | Step, if you use it |

A formula that uses another formula needs that one first. Make them in the order below.

## Ideas

### Status

```
ifs(prop("Stage") == "Not now", "Not now", prop("Stage") == "New" or empty(prop("Stage")), "New", prop("Stage") == "Decide", "Decide", prop("Stage") == "Ready" and prop("Milestone").some(current.prop("Closed")), "Released", prop("Stage") == "Ready", "Ready", length(prop("Cards")) > 0 and prop("Cards").every(current.prop("Status") == "Done"), "Check", "Building")
```

### Cards to move

```
lets(m, prop("Milestone").first(), if(empty(m), false, prop("Cards").some(current.prop("Status") != "Done" and current.prop("For milestone").map(current.prop("Name")).first() != m.prop("Name"))))
```

### Claude now

The other formulas read this one instead of the field Claude. It shows when Claude did not start within 4 minutes, or went quiet for 15 minutes.

```
lets(c, prop("Claude"), quiet, dateBetween(now(), prop("Last change"), "minutes"), ifs(c == "Asked" and empty(prop("Idea by")), "No owner", c == "Asked" and quiet >= 4, "Not started", c == "Asked", "Starting", c == "Working" and quiet >= 15, "Stopped", c == "Working", "Working", ""))
```

### Step

```
lets(busy, prop("Claude now") == "Starting" or prop("Claude now") == "Working", s, prop("Status"), ifs(s == "Not now", "Not now", s == "Released" or s == "Ready", "Done", s == "Check", "6 · You try it", s == "Building" and (busy or empty(prop("Cards")) or empty(prop("Milestone")) or prop("Cards to move")), "4 · Claude plans it", s == "Building", "5 · It is built", busy, "2 · Claude draws it", s == "Decide", "3 · You decide", "1 · You write it"))
```

### Waiting for

```
ifs(prop("Claude now") == "Starting" or prop("Claude now") == "Working", "Claude", ["New", "Decide", "Check"].includes(prop("Status")) or prop("Step") == "4 · Claude plans it", ifs(prop("Part") == "Part B", "Person B", prop("Part") == "Both", "Both of you", "Person A"), "")
```

### What to do now

```
lets(s, prop("Status"), c, prop("Claude now"), p, if(empty(prop("Milestone")), "", prop("Milestone").first().prop("Phase")), ifs(c == "No owner" or c == "Not started", "Claude did not start. Press Ask Claude, and then once more when this line changes.", c == "Reset", "Now press Ask Claude once more.", c == "Stopped", "Claude stopped before it was done. Press Ask Claude again.", c == "Starting", "Claude starts within a minute. Keep this page open, it updates by itself. Nothing after 4 minutes? Press Ask Claude again.", c == "Working" and s == "Building", "Claude is putting it in its build and making the cards. This page updates by itself.", c == "Working", "Claude is working on your idea. This page updates by itself.", s == "New", "Write one sentence, then press Ask Claude.", s == "Decide", "Look at the picture. Press Approve, or write a comment and press Ask Claude.", s == "Building" and (empty(prop("Milestone")) or empty(prop("Cards"))), "Press Ask Claude. It puts the idea in a build and makes the cards.", s == "Building" and prop("Cards to move"), "Its build was changed. Press Ask Claude to move its cards too.", s == "Building" and p == "Backlog", "Its cards wait in the backlog of a later build. Nothing for you to do now.", s == "Building" and p == "Planning", "Its cards are planned. They are built after a person starts the build.", s == "Building", "Its cards are on the board. Nothing for you to do until they are all Done.", s == "Check", "Every card is Done. Try it, and press Approve if it works.", s == "Ready", "You approved it. It goes out with its build.", s == "Released", "It is released.", "Set aside. Set Stage to New to pick it up again."))
```

### Journey

It compares the names in Claude's step as plain text, so they must match the options exactly. Here, Part A is the part with a mockup.

```
lets(t, prop("Step"), c, prop("Claude now"), n, ifs(t == "Done", 7, t == "Not now", 0, toNumber(substring(t, 0, 1))), busy, c == "Starting" or c == "Working", subs, ifs(not busy, [], n == 2, ["Reads your idea and the plan", "Draws the picture", "Picks a build", "Checks the page"], n == 4 and prop("Part") != "Part A" and prop("Part") != "Both", ["Makes the cards", "Checks the page"], n == 4, ["Puts it in the app", "Makes the cards", "Checks the page"], []), k, if(c == "Working", subs.findIndex(current == format(prop("Claude's step"))), -1), live, if(empty(subs), "", subs.map("\n        " + ifs(index < k, style("✓  " + current, "green"), index == k, style("➜  " + current, "b", "purple"), style("○  " + current, "gray"))).join("") + style("\n        Last change at " + formatDate(prop("Last change"), "HH:mm"), "i", "gray")), head, ifs(n == 0, style("Set aside", "b", "gray"), n == 7, style("Finished", "b", "green"), c == "Starting", style(" Claude is starting ", "b", "purple_background"), busy, style(" Claude is working ", "b", "purple_background"), n == 5, style(" On the board ", "b", "blue_background"), style(" Your turn ", "b", "orange_background")), head + "  " + prop("What to do now") + "\n\n" + ["1  You write it and press Ask Claude", "2  Claude draws it and picks a build", "3  You look at it and press Approve", "4  Claude puts it in the build and makes the cards", "5  The cards are built on the board", "6  You try it and press Approve"].map(ifs(n == 0, style("○  " + current, "gray"), index + 1 < n, style("✓  " + current, "green"), index + 1 == n, style("➜  " + current, "b", "orange") + live, style("○  " + current, "gray"))).join("\n"))
```

### Plan

```
lets(m, prop("Milestone").first(), cs, prop("Cards"), if(empty(m) and empty(cs), if(empty(prop("Where it fits")), "Not planned yet. Claude looks at the whole backlog and suggests a build.", "Suggested: " + prop("Where it fits") + "\nAnother build? Pick it under Milestone before you press Approve."), if(empty(m), "No build yet", "Build " + m.prop("Name") + " (" + m.prop("Phase") + ")") + if(empty(cs), "\nNo cards yet", cs.map("\n" + ifs(current.prop("Status") == "Done", "✓  ", current.prop("Status") == "Doing", "➜  ", "○  ") + current.prop("Status") + ": " + current.prop("Name")).join(""))))
```

Replace each `<address of …>` in Go to with the address of that page in your own project.

### Go to

```
lets(t, prop("Step"), c, prop("Claude now"), n, ifs(t == "Done", 7, t == "Not now", 0, toNumber(substring(t, 0, 1))), busy, c == "Starting" or c == "Working", subs, ifs(not busy, [], n == 2, ["Reads your idea and the plan", "Draws the picture", "Picks a build", "Checks the page"], n == 4 and prop("Part") != "Part A" and prop("Part") != "Both", ["Makes the cards", "Fills in the build", "Checks the page"], n == 4, ["Puts it in the app", "Makes the cards", "Fills in the build", "Checks the page"], []), k, if(c == "Working", subs.findIndex(current == format(prop("Claude's step"))), -1), live, if(empty(subs), "", subs.map("\n        " + ifs(index < k, style("✓  " + current, "green"), index == k, style("➜  " + current, "b", "purple"), style("○  " + current, "gray"))).join("") + style("\n        Last change at " + formatDate(prop("Last change"), "HH:mm"), "i", "gray")), head, ifs(n == 0, style("Set aside", "b", "gray"), n == 7, style("Finished", "b", "green"), c == "Starting", style(" Claude is starting ", "b", "purple_background"), busy, style(" Claude is working ", "b", "purple_background"), n == 5, style(" On the board ", "b", "blue_background"), style(" Your turn ", "b", "orange_background")), head + "  " + prop("What to do now") + "\n\n" + ["1  You write it and press Ask Claude", "2  Claude draws it and picks a build", "3  You look at it and press Approve", "4  Claude puts it in the build and makes the cards", "5  The cards are built on the board", "6  You try it and press Approve"].map(ifs(n == 0, style("○  " + current, "gray"), index + 1 < n, style("✓  " + current, "green"), index + 1 == n, style("➜  " + current, "b", "orange") + live, style("○  " + current, "gray"))).join("\n"))
```

## Milestones

### Closed

```
prop("Stage") == "Done"
```

### Phase

```
lets(s, format(prop("Stage")), started, ["Build", "Release", "Review"].includes(s), full, length(prop("Cards")) > 0, ifs(prop("Closed"), "Closed", started and full and prop("Cards").every(current.prop("Status") == "Done"), "Ready to close", started, "Building", prop("Places").first().prop("Milestones").filter(not current.prop("Closed")).map(current.prop("Version")).sort().first() == prop("Version"), "Planning", "Backlog"))
```

### What to do now

```
lets(p, prop("Phase"), n, length(prop("Cards")), open, length(prop("Cards").filter(current.prop("Status") != "Done")), c, format(n) + if(n == 1, " card", " cards"), ifs(p == "Backlog" and n == 0, "Nothing in it yet. Claude can already put an approved idea here.", p == "Backlog", c + if(n == 1, " waits", " wait") + " here. It opens for planning when the build before it is closed.", p == "Planning" and n == 0, "Approve ideas. Claude puts their cards in the build where they fit. It can start when it has a card.", p == "Planning", "It has " + c + ". Approve more ideas, or press Start or close to start building.", p == "Building" and n == 0, "It has no cards yet, so it cannot close.", p == "Building", format(open) + " of " + c + if(n == 1, " is", " are") + " not Done yet. It can close when all are Done.", p == "Ready to close", "Every card is Done. Do the checks below and publish on GitHub, then press Start or close. The next build opens by itself.", open > 0, format(open) + if(open == 1, " fix is", " fixes are") + " still open.", "A fix gets its own card here, with a version such as 0.1.1."))
```

### Journey

```
lets(p, prop("Phase"), n, ifs(p == "Backlog", 0, p == "Planning", 1, p == "Building", 2, p == "Ready to close", 3, 4), head, ifs(n == 0, style(" Backlog ", "b", "gray_background"), n == 1, style(" Planning ", "b", "orange_background"), n == 2, style(" Building ", "b", "blue_background"), n == 3, style(" Ready to close ", "b", "purple_background"), style(" Closed ", "b", "green_background")), head + "  " + prop("What to do now") + "\n\n" + ["1  Planning: approve ideas until there is enough, then start", "2  Building: the cards go to Done on the board", "3  Closing: do the checks, publish on GitHub and close"].map(ifs(index + 1 < n, style("✓  " + current, "green"), index + 1 == n, style("➜  " + current, "b", "orange"), style("○  " + current, "gray"))).join("\n"))
```

### Holds

```
lets(cs, prop("Cards"), rest, length(cs.filter(empty(current.prop("Size")))), if(empty(cs), "Empty", [["S", "small"], ["M", "medium"], ["L", "large"]].map(lets(a, current, k, length(cs.filter(format(current.prop("Size")) == a.at(0))), if(k == 0, "", format(k) + " " + a.at(1)))).filter(current != "").join(", ") + if(rest == 0, "", if(rest == length(cs), "", ", ") + format(rest) + " without a size")))
```

### Progress

```
lets(n, length(prop("Cards")), if(prop("Closed"), 1, if(n == 0, 0, round(length(prop("Cards").filter(current.prop("Status") == "Done")) / n * 100) / 100)))
```

Make one field like this for each part:

### Part A

```
lets(cs, prop("Cards").filter(current.prop("Part") == "Part A" or current.prop("Part") == "Both"), n, length(cs), if(prop("Closed"), 1, if(n == 0, toNumber(""), round(length(cs.filter(current.prop("Status") == "Done")) / n * 100) / 100)))
```

### Cards done

```
lets(cs, prop("Cards"), fix, cs.filter(test(current.prop("Version"), "^[0-9]+[.][0-9]+[.][0-9]+")), if(length(cs) == 0, "No cards yet", format(length(cs.filter(current.prop("Status") == "Done"))) + " of " + format(length(cs)) + " cards" + fix.map(current.prop("Version")).unique().sort().map(lets(v, current, "\n" + v + ": " + format(length(fix.filter(current.prop("Version") == v and current.prop("Status") == "Done"))) + " of " + format(length(fix.filter(current.prop("Version") == v))))).join("")))
```

### Go to on a milestone

```
link("Home", "<address of Home>")
```

## Places

### Progress of a place

```
lets(c, format(prop("Counts")), n, length(prop("Milestones")), if(c == "" or n == 0, toNumber(""), if(c == "Framework", lets(m, prop("Milestones").filter(not current.prop("Closed") and length(current.prop("Cards")) > 0).sort(current.prop("Version")).first(), if(empty(m), 1, m.prop("Progress"))), round(prop("Milestones").map(lets(v, ifs(c == "Part A", current.prop("Part A"), c == "Part B", current.prop("Part B"), current.prop("Progress")), if(empty(v), 0, v))).sum() / n * 100) / 100)))
```

### Now

```
lets(c, format(prop("Counts")), m, prop("Milestones").filter(not current.prop("Closed")).sort(current.prop("Version")).first(), if(c == "", "", if(empty(m), "Every build is closed", lets(cs, m.prop("Cards").filter(c == "All parts" or c == "Framework" or format(current.prop("Part")) == c or format(current.prop("Part")) == "Both"), m.prop("Name") + ": " + m.prop("Phase") + "\n" + format(length(cs.filter(current.prop("Status") == "To do"))) + " to do, " + format(length(cs.filter(current.prop("Status") == "Doing"))) + " doing, " + format(length(cs.filter(current.prop("Status") == "Done"))) + " done"))))
```

## Cards

### Board

```
lets(m, prop("For milestone").first(), if(empty(m) or (m.prop("Closed") and prop("Status") == "Done"), "", m.prop("Name")))
```

### What happens now

```
lets(m, prop("For milestone").first(), p, if(empty(m), "", m.prop("Phase")), ifs(prop("Status") == "Done", "It is finished. " + if(empty(prop("From idea")), "", "When every card of its idea is Done, you try it there and press Approve."), prop("Status") == "Doing", "It is being built now. When its work is approved, it goes to Done.", empty(m), "No build yet. Fill in For milestone.", p == "Closed", "It is a fix for " + m.prop("Name") + ", which is already closed. It can be built now.", p == "Backlog", "It waits in the backlog for " + m.prop("Name") + ". That build opens when the one before it is closed.", p == "Planning", "It is planned in " + m.prop("Name") + ". Building begins when a person starts that build.", "It is next in " + m.prop("Name") + ", which is being built now."))
```

Step is only needed for a plan page with its own steps. Write your own step names, and add one line for every step, because a version that the formula doesn't name shows under "After 1.0".

### Step on a card

```
ifs(empty(prop("Version")), "No step yet", prop("Version") == "0.1", "0.1 First step", prop("Version") == "0.2", "0.2 Second step", prop("Version") == "1.0", "1.0 Stable", "After 1.0")
```

## Buttons

Pick "This page" and its fields from the editor's suggestions. Typing it as plain text does not work.

### Ask Claude

Keep both in one action. In a test, a second action lost its formula.

For Claude. A press while Claude is busy changes nothing. When an idea has been on Asked for 4 minutes, the first press sets Again, and the next one sets Asked and starts Claude. The automation only reacts to a change, and a button formula that gives an empty text changes nothing, so the value Again is needed:

```
lets(c, format(This page.Claude), q, dateBetween(now(), This page.Last change, "minutes"), ifs(c == "Working" and q < 15, c, c == "Asked" and q < 4, c, c == "Asked", "Again", "Asked"))
```

For Idea by. It fills in the person who pressed, and keeps an owner who is already there:

```
if(empty(This page.Idea by), Whoever clicked, This page.Idea by.at(0))
```

### Approve

For Stage:

```
lets(s, This page.Stage, ifs(s == "Decide", "Building", s == "Building", "Ready", s))
```

For Claude. This starts Claude by itself after the first yes:

```
if(This page.Stage == "Decide", "Asked", This page.Claude)
```

### Start or close

```
lets(s, This page.Stage, p, This page.Phase, h, This page.Holds, ifs(p == "Planning" and h != "Empty", "Build", p == "Ready to close" or p == "Closed", "Done", p == "Building", "Build", "Plan"))
```
