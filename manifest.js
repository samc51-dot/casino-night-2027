'use strict';

const tourManifest = {
  plan: { file: 'floor-plan-original.jpg', width: 1536, height: 1152 },
  assets: {
    'view-0.webp': [1774, 887],
    'ballroom.webp': [1672, 941],
    'view-2.webp': [418, 389],
    'view-3.webp': [402, 389],
    'view-4.webp': [1672, 941],
    'view-5.webp': [1536, 1024],
    'view-6.webp': [392, 241],
    'centerpieces.webp': [1024, 1536]
  },
  projection: 'perspective',
  initialView: { zoom: 1, x: 0, y: 0 },
  rooms: [
    { id: 'entry', name: 'Entrance & registration', file: 'view-0.webp', map: [24, 41],
      description: 'Follow the red runner beneath the black, burgundy and gold balloon arch to registration.',
      links: [['ballroom', 50, 63], ['founders', 28, 78]], details: [['arch', 48, 35], ['sign', 77, 59]] },
    { id: 'ballroom', name: 'Main ballroom', file: 'ballroom.webp', map: [60, 41],
      description: 'The plan seats 260 around a 30 × 30 ft dance floor, with an 8 × 12 × 2 ft DJ stage.',
      links: [['entry', 28, 76]], details: [['tall', 49, 40], ['short', 13, 68], ['banquet', 85, 42], ['stage', 50, 27]] },
    { id: 'founders', name: 'Founders Room', file: 'view-2.webp', map: [22, 62],
      description: 'Keep the lounge furniture in place and use small floral accents near the existing seating.',
      links: [['entry', 26, 73], ['cocktails', 72, 73]], details: [] },
    { id: 'cocktails', name: 'Cocktail tables & beverages', file: 'view-3.webp', map: [49, 66],
      description: 'Six cocktail tables with black floor-length linens, small rose arrangements and LED votives.',
      links: [['founders', 27, 73], ['buffet', 72, 57], ['photo', 52, 65]], details: [['cocktail', 50, 49]] },
    { id: 'buffet', name: 'Buffet & dessert', file: 'view-4.webp', map: [74, 64],
      description: 'Two double-sided buffet stations share the room with the ice cream bar and dessert service.',
      links: [['cocktails', 28, 72], ['photo', 69, 72]], details: [['dessert', 56, 49]] },
    { id: 'photo', name: 'Photo booth', file: 'view-5.webp', map: [58.5, 62],
      description: 'A lettering-free backdrop with black curtains, burgundy velvet and a slim gold frame.',
      links: [['buffet', 72, 71], ['cocktails', 27, 71], ['prizes', 55, 70]], details: [['backdrop', 51, 48]] },
    { id: 'prizes', name: 'Prizes & favors', file: 'view-6.webp', map: [64, 29.5],
      description: 'Pick up playing-card favors and commemorative treats. Prom activities involve no wagering.',
      links: [['photo', 52, 70], ['ballroom', 24, 73]], details: [['favors', 59, 48]] }
  ],
  details: {
    arch: ['Balloon arch', '1 arch', 'Measure the doorway and confirm clearance before ordering.', 'Sempertex Fashion Black 080 (45%), Metallic Burgundy 518 (40%) and Reflex Gold 970 (15%).', 'Inflate in mixed sizes, cluster onto a secured garland strip, fill gaps and keep the doorway clear.', 'view-0.webp'],
    sign: ['Welcome sign', '1 sign and easel', 'Confirm frame size against the final print and available foyer space.', 'Antique gold frame, black insert and burgundy roses.', 'Place the easel off the runner and secure the insert and base florals.', 'view-0.webp'],
    tall: ['Tall centerpieces', '11 five-arm candelabras and 55 tapers', 'Confirm candelabra height with the venue and check guest sightlines.', 'Antique gold metal, ivory flameless tapers and artificial burgundy roses.', 'Seat each taper, center the candelabra and arrange roses around its base.', 'centerpieces.webp'],
    short: ['Short centerpieces', '10 bowls and 30 LED votives', 'Size the bowls to leave room for 10 place settings on each 60-inch round.', 'Gold pedestal bowls, artificial burgundy roses and glass LED votive holders.', 'Secure the roses in the bowl and space three votives around it.', 'centerpieces.webp'],
    banquet: ['Banquet table flowers', '6 low arrangements across 2 tables', 'Confirm the long table dimensions and candle spacing during the venue walkthrough.', 'Low gold vessels, burgundy roses and flameless candles.', 'Arrange three low floral pieces down each centerline. Space the candles between arrangements.', 'ballroom.webp'],
    stage: ['DJ stage', '1 stage and DJ setup', '8 × 12 × 2 ft per the supplied plan.', 'Black skirting, DJ table and venue-approved audio equipment.', 'Confirm stairs, power and cable routing with the venue and DJ before setup.', 'ballroom.webp'],
    cocktail: ['Cocktail table decorations', '6 tables, 6 vases, 18 roses and 6 votives', 'Measure tabletop diameter and drop before ordering black linens.', 'Floor-length black linens, antique gold bud vases and ribbed glass LED votives.', 'Place three roses in each bud vase and set one votive beside it.', 'view-3.webp'],
    dessert: ['Dessert display', '1 ice cream bar and coordinated dessert station', 'Confirm station dimensions and service aisles with catering.', 'Black linens, white plates, small florals and gold-framed labels.', 'Place labels at the serving edge and keep florals clear of service trays.', 'view-4.webp'],
    backdrop: ['Photo backdrop', '1 frame, 2 floral accents and LED pillars', 'Measure the booth footprint and verify the frame height with the venue.', 'Black curtains, burgundy velvet, slim gold frame and glass candle holders.', 'Secure the frame and drape, attach corner florals and leave the center clear.', 'view-5.webp'],
    favors: ['Prize favors', 'Confirm quantities with the committee.', 'Match envelope dimensions to the selected gift cards.', 'Custom playing cards, souvenirs, chocolates and black envelopes.', 'Display samples and keep reserve favors and gift cards with the attendant.', 'view-6.webp']
  }
};
