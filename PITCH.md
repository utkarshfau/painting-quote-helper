# Pitch notes

Fill this in as you build. The jury asks for the last section.

## The business

A painting business. It is the sample business that comes with the anti-slop starter kit. We did not speak to a real owner: the rules and the confirmed answers come from the kit, not from someone we interviewed.

## The admin job

Writing a painting quote by hand: labour from the wall area and the coats, travel beyond 10 km, the 150.00 EUR minimum order, 10% off the labour on jobs over 100 m², and 19% VAT. How often an owner does this and how long it takes: we do not know, because we did not ask one.

## The helper

A web page that turns wall area, coats and distance into a quote with labour, travel, net, VAT and total.

Live: https://utkarshfau.github.io/painting-quote-helper/

## How we know it works

- 5 cases are checked on every change, and a change that fails any of them is not deployed. All five answers come from the kit's sample owner, not from a person in a real business. Four ship with the kit. The fifth, "Big job: 10% off labour over 100 m²", is the rule from step 5 of the kit's README.
- A case that failed while we were building: we added "Big job" before the helper knew the rule. The pipeline went red with 4 of 5 correct (net should be 1350, the helper said 1500): https://github.com/utkarshfau/painting-quote-helper/actions/runs/46132802431. We taught the helper the rule and it went green with 5 of 5: https://github.com/utkarshfau/painting-quote-helper/actions/runs/46132915346.
- We also broke the VAT rate on purpose (0.19 to 0.91). The pipeline refused to deploy it and the live site kept the right totals: https://github.com/utkarshfau/painting-quote-helper/actions/runs/46132557288.
- Our green pipeline run: https://github.com/utkarshfau/painting-quote-helper/actions/runs/46132915346

## What it does not do yet

- No real owner has confirmed any answer. We have not checked the helper against a real painting business.
- The big-job discount is a cliff. A 100 m² job gets no discount (labour 1250.00 EUR) and a 100.5 m² job does (labour 1130.63 EUR), so the slightly bigger job costs less. We built the rule as written, "over 100 m²". No case covers the boundary or the half-cent rounding after the discount, and nobody has said whether this is intended.
- The page does not say when the big-job discount was applied. It only explains the minimum order.
- It only calculates. It does not save, send or print a quote.
- We did not use the Claude Code hook (README step 6) in this build. The pipeline was the only gate that ran.
