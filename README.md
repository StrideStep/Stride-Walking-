# Stride

Stride is a personal walking dashboard. The existing Home, Track, Routes, History, and Settings screens are preserved.

## Apple Health sync (free Shortcut bridge)

The website cannot read Apple Health directly. On iPhone, create a Shortcut named **Stride Health Sync**. It reads today's totals from Apple Health and opens this callback URL:

`https://stridestep.github.io/Stride-Walking-/?strideSync=1&steps=STEPS& miles=MILES`

Remove the space before `miles` when building the URL. Replace `STEPS` and `MILES` with the calculated values from the Shortcut.

Suggested Shortcut actions:

1. **Find Health Samples** where Type is **Steps** and Start Date is **Today**.
2. **Calculate Statistics** on those samples, using **Sum**. This is today's step total.
3. **Find Health Samples** where Type is **Walking + Running Distance** and Start Date is **Today**.
4. **Calculate Statistics** on those samples, using **Sum**. This is today's distance. Confirm the unit is miles; if the result is in meters or kilometers, convert it to miles before continuing.
5. Add a **Text** action containing the callback URL above, inserting the calculated step and mile values in the two positions.
6. Add **Open URLs** and pass it the Text result.

Shortcuts action labels can vary slightly by iOS version. After building it, run the Shortcut once and compare its totals with the Health app. If the values do not match, do not rely on the sync until the sample query is corrected; raw Health samples from multiple sources can sometimes need deduplication.

## Daily totals and individual walk receipts

- Tap **Sync Apple Health** to update the whole-day steps and walking distance.
- For an accurate timed walk receipt, sync once before pressing **Start**, then sync again after the walk and before pressing **Finish**.
- Stride calculates the walk's steps and distance from the difference between those two synced daily totals.
- Daily totals include activity outside Stride's timer.
- The timer remains a Stride session timer. GPS remains for the live map/location display, not the Health-based mileage calculation.
- If a walk is finished without a fresh Health sync, Stride labels the receipt as a GPS estimate instead.

## Privacy

Health totals and walk history are stored in this browser's local storage on this device. The Shortcut sends the two numeric totals back through the Stride page URL. This prototype does not upload your Health data to a Stride server.
