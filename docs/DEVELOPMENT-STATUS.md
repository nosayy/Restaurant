# Stav vývoja

Commit c9ddfbe: CI success, syntax a jednotkové testy. Nový blok pridáva Playwright Chromium WebGL test: mobilný viewport, dvaja obslúžení hostia, nákup, uloženie, reload, zoom, konzolové chyby a screenshoty. Výsledok nového browser jobu zatiaľ neznámy. Pevné trasy a procedurálne animácie zostávajú prototypové; všeobecný pathfinding, synchronizácia príchodu, detailné modely, reálny mobilný výkon a Pages nasadenie ešte chýbajú. Ďalší krok: vyhodnotiť browser CI a opraviť zistené chyby.

Browser run 52280858761: simulation success, browser failed before game launch because ubuntu-latest resolves to unsupported Ubuntu 26.04 for Playwright 1.56.1. Pinned runner to ubuntu-24.04. New run not yet verified.

Run 52281130158 on 08cf6e4: simulation and browser both success. Added entrance canopy, sign and benches; new visual changes await CI. Screenshot visual inspection, physical mobile performance and general navigation still outstanding.

Block 9: arrival phase 9 ticks and waiter task budget 10 ticks. Timing approximation only, not authoritative path arrival; actual navigation and browser timing verification remain open. New CI pending.

Run 52282021689: accelerated browser and simulation passed. Added explicit paid departure interval before cleaning; rendering still needs departure phase integration.

Stage implementation: investment panel, three upgrade categories with three levels, cash accounting, persistent optional upgrade fields, visible upgrade markers and departure animation. Not full construction or hiring; stage remains open. CI not awaited between implementation commits.

Added purchasable two additional table slots, persistent variable table count, visual outdoor tables and service targets. Fixed-slot prototype; terrace placement intersects existing road and requires layout correction before acceptance. No stage test awaited.

Added hireable cook/waiter assistants, recurring wages, productivity modifiers, visual assistant characters and moved road beyond terrace. Assistants are productivity bonuses, not independent task agents yet. Stage tests pending.

Added adjustable menu prices with bounded commands and price locked at guest arrival; food props appear during eating. Demand does not yet respond to prices; visuals are primitive. Stage test not awaited.

Added price-sensitive demand interval and reputation changes for completed service, expensive meals and stock shortages; displayed reputation and arrival interval in management. Balance provisional; stage validation pending.

Supply orders now reserve cash immediately and deliver after 12 simulation ticks, one pending delivery at a time; HUD countdown and basic van visualization. Existing browser save test still checks expense; full logistics and stock receipt checks to be added at stage gate. No CI wait.

Replaced assistant speed bonuses with independent parallel cook/waiter task slots, animated individual waiter routes, and save reference checks. Fixed waypoints remain; no collision avoidance or stage acceptance yet.

Added world tap selection (distinguishes camera drag/pinch), table live status and contextual terrace/kitchen purchases. Ground-plane hit regions are approximate; free placement not yet implemented. Stage testing pending.

Added surrounding city block geometry, windows, storefront entrances, street lamps and benches; batched 120 floor tiles into two instanced meshes. City buildings decorative, not accessible; visual and performance verification pending.

Terrace is now a separate permanent construction investment (900 EUR), unlocking two table purchases. Added continuous deck, side railings and planters. Existing saves with extra tables retain access. Fixed placement and provisional prices; stage validation pending.

Management UI split into construction, staff, menu and finance tabs; reputation in HUD; rounded character heads and facial details. Visual verification pending. Next gate: consolidate tests for entire starter restaurant stage.

Stage QA gate: added construction, delivery, price and 15,000-tick stress tests; browser journey covers purchases, staff, menu, delivery, 20 customers, reload and screenshots/trace. QA snapshot hook restricted to localhost. Results pending.

Starter acceptance run 52283795194 succeeded (simulation and browser). Next stage: guests now approach from sidewalk, use separate terrace/interior aisles and retain table until physical departure. Added regression test. Fixed waypoint navigation remains; no collision avoidance yet.

Added deterministic bounded A* grid routing module and tests for obstacles, unreachable destinations and same-cell routes. Not yet connected to scene movement; next integrate furniture occupancy and approach points.

Integrated grid routing into scene waypoint movement with static furniture, wall and kitchen counter occupancy. Exact final approach points retained; unreachable routes do not signal arrival. Dynamic agent avoidance and physical clearance still pending; stage QA not yet run.

Added bounded lateral steering for moving guests and waiters near other moving agents, checking static occupancy before offset. This is soft avoidance, not a collision guarantee; no waiting deadlock introduced. Browser regression required.

Navigation acceptance run 52284603960: both jobs passed. Added east dining annex with two additional tables, gated purchase, save compatibility and management UI. Prices are provisional (1500/750 EUR). New annex browser routes and visuals pending verification.

Annex now has contextual world purchase interaction, windows and plants, and waiter routes through the connecting doorway. Pending full annex browser acceptance.

User reports smooth mobile gameplay on screenshot of starter restaurant; FPS not measured and annex not verified on device. Added kitchen expansion (1200 EUR), third cook/waiter slots, independent tasks, wages, rendering, UI and save support. Second assistant price 1100 EUR provisional. New stage acceptance pending.

Added optional per-recipe ingredient stock, targeted delivery orders priced by recipe cost, stock-aware cooking and menu controls. Legacy generic stock migrates on first targeted order; generic restock remains compatible. Detailed ingredient model is portion-based, not individual raw components. Stage tests pending.

Separated ingredient orders into Stock tab, low-stock indicators and stock consistency validation. Existing quick restock button now opens stock management; browser test must be updated to order via new UI before stage acceptance.

Expanded browser acceptance to buy annex and both tables, expand kitchen, hire all assistants, order each ingredient, serve 20 customers, drain, save and reload. Localhost-only QA funding isolates expansion tests from economy grind. Normal progression affordability remains separate. Awaiting CI result.

Run 52286985120 simulation passed, browser timed out. Added named wait diagnostics with full state and page errors; removed unnecessary waiter intermediate waypoint and consume reached movement nodes immediately. Root cause not yet confirmed; rerun required.

Reduced browser wait ceiling to 60 seconds and changed throughput acceptance to per-progress checkpoints, preserving 20-customer target. Diagnostics report state on timeout. No confirmed new pass yet.

Fixed arriving guest route retry after path failure and prevented failed paths from triggering seated animation. Restored already-seated guests directly to their seats on reload. Prepared on separate branch to avoid cancelling main CI. Root cause of expansion throughput timeout remains unconfirmed.

Run 52288049358 served 22 customers with zero JS errors; guest 7 at table 6 remained arriving. Narrowed table grid obstacle to actual table half-width and added annex side aisle waypoint. Includes guest retry and reload fix. Verification pending.

Owner-directed workflow: full implementation first, consolidated QA then batch fixes and final regression. CI now manual dispatch only. Existing tests retained. No new test launched by this change.

Expanded menu to six dishes, unlock salad with terrace, pizza with annex, soup with kitchen expansion. Added matching food props, pricing and supplier UI, stock migration. Implementation-first; full QA deferred. Existing three-item test expectations need updating in consolidated QA.

Added marketing campaigns, paid demand boosts, campaign countdown and daily financial reporting. Game day is 1440 simulation ticks. Prices and durations provisional. Full QA deferred per owner instructions.

Added city clock, lunch/evening peaks and quieter night, three customer profiles with dish preferences and visible clothing distinction. Districts currently logical demand sources, not new physical city geometry. Full QA deferred.

Expanded physical city with four additional blocks, connecting streets, public park and four animated ambient vehicles. Traffic is decorative and does not affect customer simulation or deliveries. Full QA deferred.

Implemented purchasable parking, takeaway and delivery channels, external order queue, stock consumption, revenue and visible facilities. External orders currently use a separate timed preparation queue, not shared cook slots; balance and save validation deferred to consolidated QA. Prices provisional.

Added purchasable bakery, banquet facility and staff training, visible facility models, periodic stock-consuming facility orders and training speed bonus. Facility orders are abstracted, not physical customer or cook tasks; upper floors and shared capacity remain outstanding. Full QA deferred.

Added upper floor purchase and four additional tables, floor view toggle, save capacity and shared kitchen/waiter simulation. Upper floor arrival and waiter transitions currently abstracted (direct positioning), stairs decorative; physical vertical navigation and floor selection hit testing outstanding. Full QA deferred.

Added manager hiring, recurring wages, optional automatic ingredient purchasing with 500 EUR cash reserve and configurable 10/20/30 portion target. Uses existing delivery command and persists in world state. No independent manager character yet; full QA deferred.

Added permanent progression milestones, one-time rewards, city score and ranking against five fictional fixed-score competitors. Awards tracked separately from sales revenue. Competitors are benchmarks, not independently simulated restaurants. Full QA deferred.

Added pause/main menu, continue, four-step skippable onboarding, manual save request and three persisted graphics quality presets. Menu pauses simulation; browser QA will need to click continue/tutorial skip. No full QA run.

Added experimental PeerJS host-authoritative co-op, up to three guests, state snapshots, sequenced commands and remote simulation suppression. Not persistent without host; no authentication, reconnection, remote save or multiplayer QA yet. Existing renderer assumes monotonic world expansions; joining different local layouts needs further integration.

CO-OP reconnect attempts every 2.5 seconds after disconnect, session epoch/revision filtering, per-client command sequence retention across reconnect and player count. Commands while disconnected are rejected, not replayed. Host restart persistence, authentication and real multiplayer verification remain outstanding.

Unified external takeaway, delivery, bakery and banquet production with existing cook capacity. Orders reserve ingredients, wait for an available cook slot, prepare, dispatch and credit revenue once. Dine-in orders retain priority. Bakery uses fries ingredient stock and banquet burger stock as provisional proxies; dedicated recipes and physical dispatch animation outstanding. Full QA deferred.

Dedicated bakery and banquet ingredient stock, supplier deliveries, manual orders and manager replenishment. Shared cooks use distinct preparation durations. Prices and recipes remain provisional portion-based abstractions; no full QA.

Visual service pass: cookware and steam linked to cook occupancy, visible takeaway/bakery/banquet customers, delivery courier vehicle, manager character, supplier van for specialized deliveries. Actors are illustrative queue representations, not independent pathfinding agents; no visual QA yet.

Art pass: clock-driven sky and lighting, warm interior lights, illuminated street lamps, window details and striped entrance awnings. Procedural geometry only; no visual or performance QA yet.

Art detail pass: cached rounded furniture/body geometry, tableware for expanded tables, chef hats/aprons, waiter uniforms, hands and shoes, layered tree canopies and oven fronts. No browser or performance QA yet.

City detail pass: eight animated sidewalk pedestrians, parking occupancy visualization linked to restaurant guests, and three fictional competitor storefront signs. Pedestrians and parked cars are decorative, not independent economic agents. Visual/performance QA deferred.

Finance dashboard with daily and cumulative net results, table and staff occupancy, external queue and seven-day revenue/expense history. Responsive management panel and scrollable footer. Historical days begin tracking after update; no fabricated past data. Full QA deferred.

Added optional synthesized original background melody, sale/delivery/warning sounds, persisted sound toggles and transient stock/delivery/order notifications. Audio starts after user gesture; no external audio assets. Full QA deferred.

Customer patience for waiting/queued guests by profile, unpaid departures with reputation penalty, rolling 30 reviews based on price and service duration, dashboard average and lost guests. Group seating and reservations remain pending. Thresholds provisional; full QA deferred.

Two-person groups share a table and same dish, consume and pay for two portions, count both served; companion follows lead actor visually. Automatic reservations unlock at reputation 65, reserve free tables until arrival or expiration, dashboard count. No independent companion navigation or individual dish choice. Full QA deferred.

Dynamic fictional competitors accumulate visitors and changing reputation/score, influence demand, and replace fixed ranking thresholds. Rival simulation is aggregate and deterministic, not individual agents or a full rival economy. Full QA deferred.

Hybrid gameplay foundation: playable owner, camera follow, joystick/WASD, contextual order/serve/clean/cook assistance and management toggle. Local collision uses existing grid; manual action authority proximity and multiplayer avatars not yet implemented. Full QA deferred.

New worlds start owner-operated: manual order/serve/clean and kitchen start, staff hiring unlocks automatic work; legacy saves preserve previous automatic operation. Owner cooking uses primary slot; wage baseline removed for new worlds. Staffing counts and visual assistant mapping require follow-up normalization; full QA deferred.

Manual food transport: pick up ready order at kitchen, reserve it in carried phase, show tray on owner, serve only matching table, or return to kitchen. Automatic waiters ignore carried orders. Shared carry slot is temporary until per-player authority; proximity is client-side, visual QA deferred.

Manual kitchen workflow split into preparation (left), cooking (center), pickup/return (right), with colored station markers. Prepared order reserved from automated cooks, cleared if guest leaves. Ingredients deducted at cooking start, not preparation. Station distances and visual accessibility unverified; final QA deferred.

Manual dish collection and sink washing: dirty table cleared on collection, carried dirty dishes block meal pickup/preparation until washed, visible stacked plates and sink station. Automated cleaning unchanged. Washing is instant contextual action, not timed animation; final QA deferred.

Owner-operated supply deliveries now wait in a receiving queue, require physical crate pickup and kitchen storage, with visible crate models. Existing automatic worlds and owner worlds with cook/manager retain automatic stock receipt. Pending crates and carry state persisted in world. Capacity accounting and access path require follow-up; full QA deferred.

Timed contextual owner actions with progress HUD, cancel on movement or changed target, arm work animation and command dispatch only on completion. Durations provisional, no authoritative multiplayer timing yet. Full QA deferred.

Rework stage 1: enlarged surrounding walkable plot (22×24), side zones and receiving forecourt, moved neighboring buildings outward, added decorative storage and planting, smoother wider follow camera. Existing dining/kitchen footprint and NPC navigation retained temporarily; side zones are not yet functional rooms. Collision and visual QA pending.

Rework stage 1b: separate west storage room with opening to dining room, receiving pad outside, crate collection moved to receiving area and storage interaction moved into warehouse. Existing kitchen and dining remain unchanged; player collision and paths require QA. NPC path grid unchanged.

Rework stage 1c: split kitchen counter with central access, updated navigation obstacle, bounded kitchen interaction to actual kitchen, labeled four existing work zones and added prep/grill props. No new recipe simulation or multiplayer authority yet. Browser QA pending.

Rework stage 1d: four contextual world purchase pads for terrace, terrace tables, annex and restock, visible by existing state prerequisites, reuse existing host command validation. Existing prices retained. No automatic proximity debit; use action button. Visual and multiplayer QA pending.

Rework stage 1e: world pads for first cook, first waiter, first kitchen upgrade and kitchen expansion; existing command costs and prerequisites preserved. Short pad lift/scale effect on availability loss with cash reduction; heuristic visual effect, not authoritative purchase event. QA pending.
