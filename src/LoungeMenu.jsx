import { useState, useEffect, useCallback, useRef } from "react";
import { Plus, X, Trash2, Lock, Unlock, Save, PenLine, Search, ChevronDown, ChevronRight } from "lucide-react";
import { supabase, isSupabaseConfigured } from "./supabase";

const DEFAULT_CATEGORIES = [
  { id: "cat_f1", name: "Starters & Bar Bites" },
  { id: "cat_f2", name: "Pepper Soups" },
  { id: "cat_f3", name: "Native Kitchen" },
  { id: "cat_f4", name: "Grills & Signature Mains" },
  { id: "cat_f5", name: "Pasta Collection" },
  { id: "cat_f6", name: "Peppered Specials" },
  { id: "cat_f7", name: "Signature Platters" },
  { id: "cat_mk", name: "Mocktails" },
  { id: "cat_ck", name: "Cocktails" },
  { id: "cat_1", name: "Mixer" },
  { id: "cat_2", name: "Shisha Flavor" },
  { id: "cat_3", name: "Vodka" },
  { id: "cat_4", name: "Champang" },
  { id: "cat_5", name: "Whiskey" },
  { id: "cat_6", name: "Cognac" },
  { id: "cat_7", name: "Tequila" },
  { id: "cat_8", name: "Wine" },
  { id: "cat_9", name: "Sides" },
];

const DEFAULT_ITEMS = [
  // Starters & Bar Bites
  { id: "sb1", category: "Starters & Bar Bites", name: "FIRE WINGS", description: "Tender chicken wings tossed in your choice of BBQ, Sweet Chilli, Buffalo or Casabella Pepper Glaze. Served with our signature house dip", price: 15000 },
  { id: "sb2", category: "Starters & Bar Bites", name: "SUNSET CHICKEN TACOS", description: "Three soft tortillas filled with grilled chicken, fresh vegetables, cheese and Casabella signature sauce.", price: 16500 },
  { id: "sb3", category: "Starters & Bar Bites", name: "CASA BEEF TACOS", description: "Soft tacos loaded with seasoned beef strips, fresh vegetables and spicy house dressing.", price: 18000 },
  { id: "sb4", category: "Starters & Bar Bites", name: "CASA FISH TACOS", description: "Seasoned fish fillets wrapped in soft tortillas with fresh slaw, lime dressing and spicy mayo.", price: 18500 },
  { id: "sb5", category: "Starters & Bar Bites", name: "LOADED CASA FRIES", description: "Golden fries topped with peppered chicken, cheese sauce, herbs and signature dressing.", price: 14000 },
  { id: "sb6", category: "Starters & Bar Bites", name: "PEPPERED SNAIL INDULGENCE", description: "Peppered snails served with sweet plantain cubes, yam bites and Casabella pepper sauce.", price: 22000 },
  { id: "sb7", category: "Starters & Bar Bites", name: "CRISPY CHICKEN STRIPS", description: "Golden fried chicken strips served with garlic dip and sweet chilli sauce.", price: 12500 },

  // Pepper Soups
  { id: "ps1", category: "Pepper Soups", name: "THE HUNTER'S POT", description: "Rich goat meat pepper soup prepared with carefully selected native herbs and spices.", price: 15000 },
  { id: "ps2", category: "Pepper Soups", name: "FISHERMAN'S COMFORT", description: "Fresh catfish pepper soup infused with aromatic local spices.", price: 17000 },
  { id: "ps3", category: "Pepper Soups", name: "CROAKER PEPPER POT", description: "Fresh croaker fish simmered in a rich pepper soup broth.", price: 18500 },
  { id: "ps4", category: "Pepper Soups", name: "CHICKEN PEPPER SOUP", description: "Tender chicken cooked in traditional pepper soup spices.", price: 14000 },
  { id: "ps5", category: "Pepper Soups", name: "ASSORTED MEAT PEPPER SOUP", description: "A hearty blend of assorted meats in a rich pepper soup broth.", price: 15000 },
  { id: "ps6", category: "Pepper Soups", name: "SEA TREASURE PEPPER SOUP", description: "A luxurious seafood pepper soup featuring prawns, fish and shellfish.", price: 16500 },

  // Native Kitchen
  { id: "nk1", category: "Native Kitchen", name: "CASABULLA SPECIAL", description: "Soft amala served with rich ewedu, gbegiri, assorted meat and traditional stew.", price: 18000 },
  { id: "nk2", category: "Native Kitchen", name: "CASA OFADA ROYALE", description: "Premium Ofada rice served with rich ayamase sauce, plantain, assorted proteins and boiled egg.", price: 20000 },
  { id: "nk3", category: "Native Kitchen", name: "HERITAGE NATIVE RICE", description: "Traditional native rice paired with tender peppered goat meat.", price: 18500 },
  { id: "nk4", category: "Native Kitchen", name: "SMOKEHOUSE OFADA FISH", description: "Ofada rice served alongside perfectly grilled croaker fish, plantain and signature green pepper sauce.", price: 28000 },
  { id: "nk5", category: "Native Kitchen", name: "CASA VILLAGE FEAST", description: "Poundo wrap served with rich egusi soup, assorted meat and fresh fish.", price: 24000 },
  { id: "nk6", category: "Native Kitchen", name: "CHIEF'S NKWOBI", description: "Tender cow foot delicately prepared in traditional palm oil sauce.", price: 15000 },
  { id: "nk7", category: "Native Kitchen", name: "ISI EWU DELUXE", description: "Traditional goat head delicacy prepared with premium native spices.", price: 15000 },

  // Grills & Signature Mains
  { id: "gm1", category: "Grills & Signature Mains", name: "CASABELLA JOLLOF AFFAIR", description: "Smoky signature jollof rice served with glazed grilled chicken, fried plantain and house salad.", price: 20000 },
  { id: "gm2", category: "Grills & Signature Mains", name: "THE TURKEY AFFAIR", description: "Signature jollof rice paired with lemon-glazed turkey and sweet fried plantain.", price: 22000 },
  { id: "gm3", category: "Grills & Signature Mains", name: "COASTLINE SEAFOOD RICE", description: "Rich seafood rice loaded with prawns, fish and vegetables.", price: 25000 },
  { id: "gm4", category: "Grills & Signature Mains", name: "CASA OCEAN GRILL", description: "Whole grilled croaker fish marinated in herbs and spices, served with two sides of your choice.", price: 32000 },
  { id: "gm5", category: "Grills & Signature Mains", name: "FIREWOOD CHICKEN SUPREME", description: "Perfectly grilled chicken glazed with Casabella pepper sauce and served with premium sides.", price: 25000 },
  { id: "gm6", category: "Grills & Signature Mains", name: "SURULERE GRILL MASTER", description: "A combination of grilled chicken, turkey, peppered gizzard and signature sides.", price: 28000 },

  // Pasta Collection
  { id: "pa1", category: "Pasta Collection", name: "SPICY CHICKEN ALFREDO", description: "Creamy Alfredo pasta tossed with grilled chicken, mushrooms and parmesan cheese.", price: 28000 },
  { id: "pa2", category: "Pasta Collection", name: "CASA SHRIMP ALFREDO", description: "Creamy pasta loaded with succulent shrimp and finished with fresh herbs.", price: 30000 },
  { id: "pa3", category: "Pasta Collection", name: "SEAFOOD INDULGENCE PASTA", description: "Premium seafood pasta featuring prawns, shrimp and fish in a rich creamy sauce.", price: 35000 },
  { id: "pa4", category: "Pasta Collection", name: "STIR-FRIED SPAGHETTI", description: "Spaghetti stir-fried with vegetables and your choice of chicken or beef.", price: 18000 },
  { id: "pa5", category: "Pasta Collection", name: "MARINARA PASTA", description: "Your choice of pasta tossed in Casabella's slow-cooked tomato marinara sauce.", price: 22000 },

  // Peppered Specials
  { id: "psp1", category: "Peppered Specials", name: "MIDNIGHT ASUN", description: "Tender goat meat sautéed in spicy pepper sauce and native seasonings.", price: 14000 },
  { id: "psp2", category: "Peppered Specials", name: "PEPPERED GIZZARD SUPREME", description: "Tender fried gizzards tossed in rich pepper sauce.", price: 13000 },
  { id: "psp3", category: "Peppered Specials", name: "GIZDO MANIA", description: "A flavorful combination of peppered gizzard and sweet fried plantain.", price: 14000 },
  { id: "psp4", category: "Peppered Specials", name: "CASA PEPPERED TURKEY", description: "Juicy turkey cuts glazed in Casabella pepper sauce.", price: 10500 },

  // Signature Platters
  { id: "sp1", category: "Signature Platters", name: "THE CASA CHILL BOARD (Serves 2-3 Guests)", description: "Chicken Wings, Peppered Gizzard, Sweet Potato Wedges, Plantain Cubes, Onion Rings, House Slaw, Signature Dips", price: 40000 },
  { id: "sp2", category: "Signature Platters", name: "THE CREW TABLE (Serves 4-5 Guests)", description: "Chicken Wings, Asun, Chicken Tacos, Lemon Glazed Turkey, Loaded Fries, Plantain Boats, Signature Sauces", price: 65000 },
  { id: "sp3", category: "Signature Platters", name: "THE SURULERE SOCIAL (Serves 4-6 Guests)", description: "Grilled Croaker Fish, Chicken Wings, Peppered Gizzard, Asun, Chicken Tacos, Sweet Potato Wedges, Plantain Boats, 2 Portions Signature Jollof Rice, House Sauces", price: 85000 },
  { id: "sp4", category: "Signature Platters", name: "CASA SEAFOOD EXPERIENCE (Serves 4-6 Guests)", description: "Grilled Jumbo Prawns, Grilled Croaker Fish, Seafood Butter Sauce, Coconut Rice, Sautéed Vegetables, Fried Plantain, Lemon Herb Sauce", price: 95000 },
  { id: "sp5", category: "Signature Platters", name: "THE SNAIL SOCIETY (Serves 3-5 Guests)", description: "Peppered Snails, Chicken Wings, Yam Bites, Sweet Potato Wedges, Plantain Cubes, Signature Pepper Sauce, House Dips", price: 85000 },
  { id: "sp6", category: "Signature Platters", name: "CASABELLA ROYAL FEAST (Serves 6-8 Guests)", description: "Whole Grilled Croaker, Firewood Chicken, Lemon Glazed Turkey, Asun, Chicken Wings, Chicken Tacos, Signature Jollof Rice, Coconut Rice, Plantain Boats, Premium Sauces", price: 135000 },
  { id: "sp7", category: "Signature Platters", name: "CASA BELLA GRANDE VIP CELEBRATION FEAST (Serves 8-12 Guests)", description: "Whole Grilled Croaker, Jumbo Prawns, Peppered Snails, Firewood Chicken, Asun, Chicken Wings, Chicken Tacos, Signature Jollof Rice, Coconut Rice, Native Rice, Plantain Boats, Premium Signature Sauces", price: 195000 },

  // Mocktails
  { id: "mk1", category: "Mocktails", name: "Tropical Sunset", description: "Pineapple juice, orange juice, grenadine, ice", price: 8000 },
  { id: "mk2", category: "Mocktails", name: "Virgin Mojito", description: "Mint leaves, lime juice, sugar syrup, soda water", price: 8000 },
  { id: "mk3", category: "Mocktails", name: "Blue Lagoon Mocktail", description: "Blue curaçao syrup, lemonade, lime juice", price: 8000 },
  { id: "mk4", category: "Mocktails", name: "Strawberry Basil Cooler", description: "Strawberries, basil leaves, lemon juice, sugar syrup, soda water", price: 8500 },
  { id: "mk5", category: "Mocktails", name: "Cucumber Mint Splash", description: "Cucumber slices, mint leaves, lime juice, soda water", price: 8000 },
  { id: "mk6", category: "Mocktails", name: "Mango Passion Fizz", description: "Mango puree, passion fruit syrup, soda water", price: 8000 },
  { id: "mk7", category: "Mocktails", name: "Watermelon Breeze", description: "Watermelon juice, lime juice, mint garnish", price: 8000 },
  { id: "mk8", category: "Mocktails", name: "Coconut Paradise", description: "Coconut cream, pineapple juice, coconut syrup", price: 8000 },
  { id: "mk9", category: "Mocktails", name: "Berry Lemon Sparkler", description: "Mixed berries, lemon juice, sugar syrup, soda water", price: 8500 },
  { id: "mk10", category: "Mocktails", name: "Ginger Citrus Punch", description: "Orange juice, lemon juice, ginger syrup, soda water", price: 8500 },

  // Cocktails
  { id: "ck1", category: "Cocktails", name: "Mojito", description: "White rum, lime juice, sugar, mint leaves, soda water", price: 10000 },
  { id: "ck2", category: "Cocktails", name: "Margarita", description: "Tequila, triple sec, lime juice", price: 12000 },
  { id: "ck3", category: "Cocktails", name: "Cosmopolitan", description: "Vodka, triple sec, lime juice, cranberry juice", price: 10000 },
  { id: "ck4", category: "Cocktails", name: "Daiquiri", description: "White rum, lime juice, simple syrup", price: 10000 },
  { id: "ck5", category: "Cocktails", name: "Whiskey Sour", description: "Whiskey, lemon juice, sugar syrup", price: 12000 },
  { id: "ck6", category: "Cocktails", name: "Long Island Iced Tea", description: "Vodka, gin, tequila, white rum, triple sec, lemon juice, cola", price: 15000 },
  { id: "ck7", category: "Cocktails", name: "Pina Colada", description: "White rum, pineapple juice, coconut cream", price: 10000 },
  { id: "ck8", category: "Cocktails", name: "Tequila Sunrise", description: "Tequila, orange juice, grenadine", price: 10000 },
  { id: "ck9", category: "Cocktails", name: "Negroni", description: "Gin, campari, sweet vermouth", price: 10000 },
  { id: "ck10", category: "Cocktails", name: "Old Fashioned", description: "Whiskey, sugar, bitters", price: 10000 },

  // Mixer
  { id: "m1", category: "Mixer", name: "COKE/SPIRIT/TONIC/SODA", description: "Chilled classic carbonated soft drink or premium mixer", price: 2000 },
  { id: "m2", category: "Mixer", name: "WATER", description: "Pure still mineral water, served chilled", price: 2000 },
  { id: "m3", category: "Mixer", name: "CRANBERRY", description: "Refreshing tangy cranberry juice blend", price: 3000 },
  { id: "m4", category: "Mixer", name: "RED BULL", description: "Premium energy drink to spark your night", price: 4000 },
  { id: "m5", category: "Mixer", name: "ORANGE / GRAPE JUICE", description: "Freshly squeezed chilled fruit juice", price: 5000 },

  // Shisha Flavor
  { id: "sh1", category: "Shisha Flavor", name: "Mint", description: "Cool and invigorating classic mint herbal hookah blend", price: 15000 },
  { id: "sh2", category: "Shisha Flavor", name: "Strawberry", description: "Sweet and aromatic ripe strawberry flavor", price: 15000 },
  { id: "sh3", category: "Shisha Flavor", name: "Ice and mint", description: "Sub-zero chilled mint sensation with rich smooth smoke", price: 15000 },
  { id: "sh4", category: "Shisha Flavor", name: "Mango", description: "Exotic tropical sweet mango essence", price: 15000 },
  { id: "sh5", category: "Shisha Flavor", name: "Orange", description: "Zesty citrus blast of ripe sun-kissed orange", price: 15000 },
  { id: "sh6", category: "Shisha Flavor", name: "Chocolate", description: "Indulgent rich dark chocolate hookah blend", price: 15000 },
  { id: "sh7", category: "Shisha Flavor", name: "Double apple", description: "Traditional anise-infused crisp double apple flavor", price: 15000 },

  // Vodka
  { id: "v1", category: "Vodka", name: "JAGERMEISTER", description: "Iconic German herbal liqueur blended with 56 botanicals", price: 55000 },
  { id: "v2", category: "Vodka", name: "TANQUERAY", description: "London dry gin crafted with juniper, coriander, and angelica", price: 90000 },
  { id: "v3", category: "Vodka", name: "BOMBAY", description: "Vibrant sapphire gin infused with 10 hand-selected botanicals", price: 50000 },
  { id: "v4", category: "Vodka", name: "CIROC", description: "Ultra-premium French vodka distilled five times from fine grapes", price: 80000 },

  // Champang
  { id: "ch1", category: "Champang", name: "BLUE NUN SILVER", description: "Elegant sparkling wine with crisp fruity aromas", price: 45000 },
  { id: "ch2", category: "Champang", name: "BLUE NUN GOLD", description: "Luxury sparkling wine infused with real 24k gold flakes", price: 60000 },
  { id: "ch3", category: "Champang", name: "ANGELUS", description: "Smooth French sparkling champagne with subtle honey notes", price: 80000 },
  { id: "ch4", category: "Champang", name: "BELAIRE ROSE", description: "Stunning French sparkling rosé with aromas of strawberry and blackcurrant", price: 100000 },
  { id: "ch5", category: "Champang", name: "MOET BRUT", description: "Classic Imperial Brut champagne with crisp apple and white citrus notes", price: 140000 },
  { id: "ch6", category: "Champang", name: "MOET ROSE", description: "Radiant and glamorous champagne with vibrant red berry notes", price: 180000 },
  { id: "ch7", category: "Champang", name: "VEUVE CLICQUOT", description: "Signature yellow label champagne with crisp fruit and brioche notes", price: 170000 },
  { id: "ch8", category: "Champang", name: "VEUVE RICH", description: "Rich custom champagne crafted specifically for mixology over ice", price: 240000 },
  { id: "ch9", category: "Champang", name: "G.H MUMM", description: "Cordon Rouge champagne with vibrant acidity and vanilla undertones", price: 155000 },
  { id: "ch10", category: "Champang", name: "AGE OF SPACE GOLD", description: "Prestigious luxury champagne presented in a gold collector bottle", price: 900000 },

  // Whiskey
  { id: "w1", category: "Whiskey", name: "JAMESON BLACK BARREL", description: "Triple-distilled Irish whiskey aged in double-charred oak barrels", price: 70000 },
  { id: "w2", category: "Whiskey", name: "CHIVAS 15 YRS", description: "Rich blended Scotch whisky selectively finished in Grande Champagne Cognac casks", price: 110000 },
  { id: "w3", category: "Whiskey", name: "CHIVA 18YRS", description: "Complex 85-flavor note blended Scotch whisky with velvety dark chocolate finish", price: 130000 },
  { id: "w4", category: "Whiskey", name: "GLENFIDDICH 12YRS", description: "Signature single malt Scotch with fresh pear and subtle oak notes", price: 100000 },
  { id: "w5", category: "Whiskey", name: "GLENFIDDICH 15YRS", description: "Solera vat matured single malt with warm spice and honey notes", price: 130000 },
  { id: "w6", category: "Whiskey", name: "GLENFIDDICH 18YRS", description: "Rich oak aged single malt with dried fruit and elegant cinnamon spice", price: 200000 },
  { id: "w7", category: "Whiskey", name: "GLENFIDDICH 21YRS", description: "Exquisite single malt finished in Caribbean rum casks for sweet fig notes", price: 500000 },
  { id: "w8", category: "Whiskey", name: "GLENLIVET 15YRS", description: "French oak Reserve single malt with rich spicy oak character", price: 135000 },
  { id: "w9", category: "Whiskey", name: "JACK DANIELS", description: "Tennessee whiskey charcoal mellowed drop by drop for classic smoothness", price: 60000 },
  { id: "w10", category: "Whiskey", name: "BLACK LABEL", description: "Iconic Johnnie Walker 12-year blended Scotch with deep smoky complexity", price: 80000 },
  { id: "w11", category: "Whiskey", name: "MONKEY SHOULDER", description: "Smooth and rich 100% malt Scotch whisky made for mixing", price: 80000 },
  { id: "w12", category: "Whiskey", name: "SINGLETON 12YRS", description: "Smooth Speyside single malt with luscious fruit and toasted nut flavors", price: 100000 },
  { id: "w13", category: "Whiskey", name: "OBSERVATORY", description: "Single grain 20-year Scotch whisky with subtle vanilla and orange notes", price: 70000 },

  // Cognac
  { id: "cg1", category: "Cognac", name: "MARTELL VS", description: "Smooth and fruity cognac with vibrant notes of plum and apricot", price: 90000 },
  { id: "cg2", category: "Cognac", name: "MARTELL BLUE SWIFT", description: "VSOP cognac finished in Kentucky bourbon casks for toasted oak richness", price: 140000 },
  { id: "cg3", category: "Cognac", name: "MARTEL XO", description: "Prestigious blend of Grande Champagne and Borderies eaux-de-vie", price: 550000 },
  { id: "cg4", category: "Cognac", name: "HENNESSY VS", description: "World-renowned bold cognac with toasted oak and fruity spice aromas", price: 90000 },
  { id: "cg5", category: "Cognac", name: "HENNESSY VSOP", description: "Harmonious blend of 60 eaux-de-vie with subtle vanilla and cinnamon notes", price: 160000 },
  { id: "cg6", category: "Cognac", name: "HENNESSY XO", description: "Extra Old cognac with deep mahogany hues, rich candied fruit, and dark cocoa", price: 600000 },
  { id: "cg7", category: "Cognac", name: "REMY MARTIN VSOP", description: "Iconic Fine Champagne Cognac with elegant aromas of vanilla and ripe peach", price: 120000 },
  { id: "cg8", category: "Cognac", name: "REMY MARTIN 1738", description: "Royal Accord cognac aged in toasted oak barrels for rich butterscotch notes", price: 160000 },
  { id: "cg9", category: "Cognac", name: "REMY MARTIN XO", description: "Exquisite blend of up to 400 eaux-de-vie with notes of passion fruit and floral spice", price: 460000 },
  { id: "cg10", category: "Cognac", name: "O'USSE VSOP", description: "D'USSÉ bold VSOP cognac naturally aged in Chateau de Cognac cellars", price: 135000 },

  // Tequila
  { id: "t1", category: "Tequila", name: "OMELCA BLANCO", description: "Fresh blue agave tequila with crisp herbal and citrus notes", price: 70000 },
  { id: "t2", category: "Tequila", name: "AMANI BLANCO", description: "Artisanal 100% blue agave tequila with smooth peppery agave flavor", price: 180000 },
  { id: "t3", category: "Tequila", name: "AMANI REPOSADO", description: "Oak-matured 100% agave tequila with subtle vanilla and caramel notes", price: 200000 },
  { id: "t4", category: "Tequila", name: "CASAMINGO BLANCO", description: "Ultra-premium Casamigos blanco with sweet agave and crisp citrus finish", price: 500000 },
  { id: "t5", category: "Tequila", name: "CASAMINGO REPOSSADO", description: "Casamigos reposado aged 7 months in American white oak barrels", price: 330000 },
  { id: "t6", category: "Tequila", name: "MAGNUN CASAMIGO", description: "Magnum bottle of Casamigos premium tequila", price: 350000 },
  { id: "t7", category: "Tequila", name: "DON JULIO REPOSADO", description: "Golden reposado aged 8 months with hints of dark chocolate and vanilla", price: 305000 },
  { id: "t8", category: "Tequila", name: "DON JULIO 1942", description: "Legendary luxury añejo tequila handcrafted in small batches", price: 650000 },
  { id: "t9", category: "Tequila", name: "PATRON BLANCO", description: "Smooth Silver Patrón tequila distilled in small copper pot stills", price: 105000 },
  { id: "t10", category: "Tequila", name: "VOLCAN", description: "Volcán de Mi Tierra tequila blending lowland and highland blue agave", price: 125000 },

  // Wine
  { id: "wn1", category: "Wine", name: "CARLO ROSSI", description: "Smooth medium-bodied red wine with fresh berry notes", price: 40000 },
  { id: "wn2", category: "Wine", name: "CARLOS ROSSI (WHITE)", description: "Crisp light-bodied white wine with clean citrus aromas", price: 40000 },
  { id: "wn3", category: "Wine", name: "ESCUDO ROJO", description: "Refined Chilean red wine blend with ripe black fruit notes", price: 55000 },
  { id: "wn4", category: "Wine", name: "FOUR COUSIN (RED)", description: "Easy-drinking sweet red wine with rich ruby clarity", price: 40000 },
  { id: "wn5", category: "Wine", name: "FOUR COUSIN (WHITE)", description: "Refreshing sweet white wine with tropical fruit flavors", price: 40000 },
  { id: "wn6", category: "Wine", name: "SANDERMAN", description: "Rich ruby port wine with deep fruit intensity and smooth warm finish", price: 55000 },

  // Sides
  { id: "sd1", category: "Sides", name: "Yam Fries", description: "Crispy golden fried yam strips served with spicy house dip", price: 5000 },
  { id: "sd2", category: "Sides", name: "Sweet Potato Wedges", description: "Seasoned crispy sweet potato wedges baked to perfection", price: 5500 },
  { id: "sd3", category: "Sides", name: "French Fries", description: "Classic golden crispy potato fries sprinkled with sea salt", price: 5000 },
  { id: "sd4", category: "Sides", name: "Fried Plantain", description: "Sweet caramelized ripe plantain slices fried golden brown", price: 4500 },
  { id: "sd5", category: "Sides", name: "Coleslaw", description: "Fresh crunchy shredded cabbage and carrots in creamy house dressing", price: 5000 },
  { id: "sd6", category: "Sides", name: "Sautéed Vegetables", description: "Fresh garden vegetables lightly sautéed in herb garlic butter", price: 4500 },
  { id: "sd7", category: "Sides", name: "Extra Pepper Sauce", description: "Spicy homemade fiery chili pepper dipping sauce", price: 3000 },
  { id: "sd8", category: "Sides", name: "Extra House Dip", description: "Creamy signature lounge dipping sauce", price: 3000 },
];

const DEFAULT_SETTINGS = { whatsappNumber: "", loungeName: "Casa Bella Lounge", tagline: "Where every evening feels like home", pin: "20262027" };

function naira(n) {
    return "\u20a6" + Number(n).toLocaleString("en-NG");
}

function uid() {
    return Math.random().toString(36).slice(2, 9);
}

function formatPriceInput(val) {
    if (val === "" || val === null || val === undefined) return "";
    const clean = String(val).replace(/[^\d]/g, "");
    if (!clean) return "";
    return Number(clean).toLocaleString("en-US");
}

function parsePriceInput(val) {
    if (!val) return 0;
    const clean = String(val).replace(/[^\d]/g, "");
    return Number(clean) || 0;
}

export default function LoungeMenu() {
    const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
    const [items, setItems] = useState(DEFAULT_ITEMS);
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);
    const [loaded, setLoaded] = useState(false);
    const [adminOpen, setAdminOpen] = useState(false);
    const [authed, setAuthed] = useState(false);
    const [pinInput, setPinInput] = useState("");
    const [pinError, setPinError] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [showBackToTop, setShowBackToTop] = useState(false);
    const sectionRefs = useRef({});

    // Item draft state
    const [editingId, setEditingId] = useState(null);
    const [draft, setDraft] = useState(null);
    const [saveNote, setSaveNote] = useState("");
    const [collapsedCategories, setCollapsedCategories] = useState({});

    // Category draft state
    const [editingCatId, setEditingCatId] = useState(null);
    const [catDraft, setCatDraft] = useState(null);
    const [catNote, setCatNote] = useState("");

    useEffect(() => {
        (async () => {
            let loadedCategories = null;
            let loadedItems = null;
            let loadedSettings = null;

            if (isSupabaseConfigured && supabase) {
                try {
                    // Fetch categories
                    const { data: catData, error: catErr } = await supabase
                        .from("categories")
                        .select("*")
                        .order("created_at", { ascending: true });

                    if (!catErr && catData && catData.length > 0) {
                        loadedCategories = catData.map((c) => ({ id: String(c.id), name: c.name }));
                    } else if (!catErr && catData && catData.length === 0) {
                        await supabase.from("categories").insert(DEFAULT_CATEGORIES);
                        loadedCategories = DEFAULT_CATEGORIES;
                    }

                    // Fetch menu items
                    const { data: itemsData, error: itemsErr } = await supabase
                        .from("menu_items")
                        .select("*")
                        .order("created_at", { ascending: true });

                    if (!itemsErr && itemsData && itemsData.length > 0) {
                        loadedItems = itemsData.map((item) => ({
                            id: String(item.id),
                            category: item.category,
                            name: item.name,
                            description: item.description || "",
                            price: Number(item.price),
                        }));
                    } else if (!itemsErr && itemsData && itemsData.length === 0) {
                        await supabase.from("menu_items").insert(
                            DEFAULT_ITEMS.map((i) => ({
                                id: i.id,
                                category: i.category,
                                name: i.name,
                                description: i.description,
                                price: i.price,
                            }))
                        );
                        loadedItems = DEFAULT_ITEMS;
                    }

                    // Fetch settings
                    const { data: settingsData, error: settingsErr } = await supabase
                        .from("lounge_settings")
                        .select("*")
                        .eq("id", 1)
                        .maybeSingle();

                    if (!settingsErr && settingsData) {
                        loadedSettings = {
                            loungeName: settingsData.lounge_name || DEFAULT_SETTINGS.loungeName,
                            tagline: settingsData.tagline || DEFAULT_SETTINGS.tagline,
                            whatsappNumber: settingsData.whatsapp_number || DEFAULT_SETTINGS.whatsappNumber,
                            pin: settingsData.pin || DEFAULT_SETTINGS.pin,
                        };
                    }
                } catch (err) {
                    console.warn("Supabase fetch failed, falling back to local storage:", err);
                }
            }

            if (!loadedCategories) {
                const localCats = localStorage.getItem("menu-categories");
                if (localCats) {
                    try { loadedCategories = JSON.parse(localCats); } catch { /* ignore */ }
                }
                if (!loadedCategories) {
                    loadedCategories = DEFAULT_CATEGORIES;
                    localStorage.setItem("menu-categories", JSON.stringify(DEFAULT_CATEGORIES));
                }
            }

            if (!loadedItems) {
                const localItems = localStorage.getItem("menu-items");
                if (localItems) {
                    try { loadedItems = JSON.parse(localItems); } catch { /* ignore */ }
                }
                if (!loadedItems) {
                    loadedItems = DEFAULT_ITEMS;
                    localStorage.setItem("menu-items", JSON.stringify(DEFAULT_ITEMS));
                }
            }

            if (!loadedSettings) {
                const localSettings = localStorage.getItem("menu-settings");
                if (localSettings) {
                    try { loadedSettings = { ...DEFAULT_SETTINGS, ...JSON.parse(localSettings) }; } catch { /* ignore */ }
                }
                if (!loadedSettings) {
                    loadedSettings = DEFAULT_SETTINGS;
                    localStorage.setItem("menu-settings", JSON.stringify(DEFAULT_SETTINGS));
                }
            }

            setCategories(loadedCategories);
            setItems(loadedItems);
            setSettings(loadedSettings);
            setLoaded(true);
        })();
    }, []);

    // Category CRUD
    const saveCategoryToBackend = useCallback(async (catToSave, nextCategories, oldName) => {
        setCategories(nextCategories);
        localStorage.setItem("menu-categories", JSON.stringify(nextCategories));

        // If category name changed, update items in this category
        if (oldName && oldName !== catToSave.name) {
            setItems((prevItems) => {
                const updatedItems = prevItems.map((item) =>
                    item.category === oldName ? { ...item, category: catToSave.name } : item
                );
                localStorage.setItem("menu-items", JSON.stringify(updatedItems));
                return updatedItems;
            });

            if (isSupabaseConfigured && supabase) {
                try {
                    await supabase
                        .from("menu_items")
                        .update({ category: catToSave.name })
                        .eq("category", oldName);
                } catch (err) {
                    console.error("Failed to update menu items category in Supabase", err);
                }
            }
        }

        if (isSupabaseConfigured && supabase) {
            try {
                await supabase.from("categories").upsert({
                    id: catToSave.id,
                    name: catToSave.name,
                });
            } catch (err) {
                console.error("Failed to save category to Supabase", err);
            }
        }
    }, []);

    const deleteCategoryFromBackend = useCallback(async (id, nextCategories) => {
        setCategories(nextCategories);
        localStorage.setItem("menu-categories", JSON.stringify(nextCategories));

        if (isSupabaseConfigured && supabase) {
            try {
                await supabase.from("categories").delete().eq("id", id);
            } catch (err) {
                console.error("Failed to delete category from Supabase", err);
            }
        }
    }, []);

    // Item CRUD
    const saveItemToBackend = useCallback(async (itemToSave, nextItems) => {
        setItems(nextItems);
        localStorage.setItem("menu-items", JSON.stringify(nextItems));

        if (isSupabaseConfigured && supabase) {
            try {
                await supabase.from("menu_items").upsert({
                    id: itemToSave.id,
                    category: itemToSave.category,
                    name: itemToSave.name,
                    description: itemToSave.description,
                    price: itemToSave.price,
                });
            } catch (err) {
                console.error("Failed to save menu item to Supabase", err);
            }
        }
    }, []);

    const deleteItemFromBackend = useCallback(async (id, nextItems) => {
        setItems(nextItems);
        localStorage.setItem("menu-items", JSON.stringify(nextItems));

        if (isSupabaseConfigured && supabase) {
            try {
                await supabase.from("menu_items").delete().eq("id", id);
            } catch (err) {
                console.error("Failed to delete menu item from Supabase", err);
            }
        }
    }, []);

    const persistSettings = useCallback(async (next) => {
        setSettings(next);
        localStorage.setItem("menu-settings", JSON.stringify(next));

        if (isSupabaseConfigured && supabase) {
            try {
                await supabase.from("lounge_settings").upsert({
                    id: 1,
                    lounge_name: next.loungeName,
                    tagline: next.tagline,
                    whatsapp_number: next.whatsappNumber,
                    pin: next.pin,
                });
            } catch (err) {
                console.error("Failed to save settings to Supabase", err);
            }
        }
    }, []);

    const categoryNames = ["all", ...categories.map((c) => c.name)];
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const visibleItems = items.filter((item) => {
        if (!normalizedQuery) return true;
        const matchesName = (item.name || "").toLowerCase().includes(normalizedQuery);
        const matchesDescription = (item.description || "").toLowerCase().includes(normalizedQuery);
        const matchesCatName = (item.category || "").toLowerCase().includes(normalizedQuery);
        return matchesName || matchesDescription || matchesCatName;
    });

    // Scroll-to-section handler
    function scrollToCategory(cat) {
        if (cat === "all") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setActiveCategory("all");
            return;
        }
        const el = sectionRefs.current[cat];
        if (el) {
            const offset = 72; // height of sticky nav
            const top = el.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: "smooth" });
        }
    }

    // Back-to-top scroll listener
    useEffect(() => {
        function onScroll() {
            setShowBackToTop(window.scrollY > 300);
        }
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // IntersectionObserver: highlight active category tab as sections scroll into view
    useEffect(() => {
        if (normalizedQuery) return; // skip while searching
        const observers = [];
        Object.entries(sectionRefs.current).forEach(([cat, el]) => {
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveCategory(cat); },
                { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
            );
            obs.observe(el);
            observers.push(obs);
        });
        return () => observers.forEach((o) => o.disconnect());
    }, [categories, normalizedQuery]);

    function tryUnlock() {
        if (pinInput === settings.pin) {
            setAuthed(true);
            setAdminOpen(true);
            setPinError("");
            setPinInput("");
        } else {
            setPinError("Wrong PIN. Try again.");
        }
    }

    // Category handlers
    function startNewCategory() {
        const id = uid();
        setEditingCatId(id);
        setCatDraft({ id, name: "" });
    }
    function startEditCategory(cat) {
        setEditingCatId(cat.id);
        setCatDraft({ ...cat });
    }
    async function saveCategoryDraft() {
        if (!catDraft.name.trim()) return;
        const existing = categories.find((c) => c.id === catDraft.id);
        const oldName = existing ? existing.name : null;
        const next = existing
            ? categories.map((c) => (c.id === catDraft.id ? catDraft : c))
            : [...categories, catDraft];
        await saveCategoryToBackend(catDraft, next, oldName);
        setEditingCatId(null);
        setCatDraft(null);
        setCatNote("Category saved");
        setTimeout(() => setCatNote(""), 1500);
    }
    async function deleteCategory(id) {
        const catToDelete = categories.find((c) => c.id === id);
        if (!catToDelete) return;
        const next = categories.filter((c) => c.id !== id);
        await deleteCategoryFromBackend(id, next);
        if (editingCatId === id) {
            setEditingCatId(null);
            setCatDraft(null);
        }
    }

    // Item handlers
    function startEdit(item) {
        setEditingId(item.id);
        setDraft({ ...item, price: formatPriceInput(item.price) });
    }
    function startNew() {
        const id = uid();
        const defaultCat = categories[0]?.name || "Signature Cocktails";
        setEditingId(id);
        setDraft({ id, category: defaultCat, name: "", description: "", price: "" });
    }
    async function saveDraft() {
        if (!draft.name.trim()) return;
        const normalizedDraft = { ...draft, price: parsePriceInput(draft.price) };
        const exists = items.some((i) => i.id === normalizedDraft.id);
        const next = exists ? items.map((i) => (i.id === normalizedDraft.id ? normalizedDraft : i)) : [...items, normalizedDraft];
        await saveItemToBackend(normalizedDraft, next);
        setEditingId(null);
        setDraft(null);
        setSaveNote("Item saved");
        setTimeout(() => setSaveNote(""), 1500);
    }
    async function deleteItem(id) {
        const next = items.filter((i) => i.id !== id);
        await deleteItemFromBackend(id, next);
        if (editingId === id) {
            setEditingId(null);
            setDraft(null);
        }
    }

    function toggleCategory(category) {
        setCollapsedCategories((prev) => ({ ...prev, [category]: prev[category] === false }));
    }

    const itemGroups = categories
        .map((category) => ({
            category: category.name,
            items: items.filter((item) => item.category === category.name),
        }));

    const uncategorizedItems = items.filter((item) => !categories.some((category) => category.name === item.category));
    if (uncategorizedItems.length > 0) {
        itemGroups.push({ category: "Uncategorized", items: uncategorizedItems });
    }

    const brass = "#c9a15a";
    const bgDeep = "#15110d";
    const bgPanel = "#1e1812";
    const cream = "#ece2d2";
    const muted = "#9c9080";
    const line = "#3a3025";

    if (!loaded) {
        return (
            <div style={{ background: bgDeep, color: muted, minHeight: 300, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia, serif" }}>
                Setting the table...
            </div>
        );
    }

    return (
        <div style={{ background: bgDeep, minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", color: cream, paddingBottom: 48 }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        .lm-serif { font-family: 'Playfair Display', Georgia, serif; }
        .lm-mono { font-family: 'IBM Plex Mono', monospace; }
        .lm-scrollbar::-webkit-scrollbar { height: 4px; }
        .lm-scrollbar::-webkit-scrollbar-thumb { background: ${line}; border-radius: 2px; }
        .lm-tab { transition: color 0.2s ease, border-color 0.2s ease; }
        .lm-row { transition: background 0.15s ease; }
        .lm-row:hover { background: rgba(201,161,90,0.05); }
        input.lm-input, textarea.lm-input, select.lm-input {
          background: ${bgDeep}; border: 1px solid ${line}; color: ${cream};
          border-radius: 6px; padding: 8px 10px; font-family: 'Inter', sans-serif; font-size: 13px; width: 100%;
        }
        input.lm-input:focus, textarea.lm-input:focus, select.lm-input:focus { outline: none; border-color: ${brass}; }
      `}</style>

            {/* Hero */}
            <div style={{ textAlign: "center", padding: "56px 24px 32px", borderBottom: `1px solid ${line}` }}>
                <div className="lm-serif" style={{ fontSize: 13, letterSpacing: 3, color: brass, textTransform: "uppercase", marginBottom: 10 }}>
                    Lounge Menu
                </div>
                <div className="lm-serif" style={{ fontSize: 42, fontWeight: 700, color: cream, lineHeight: 1.1 }}>
                    {settings.loungeName}
                </div>
                <div className="lm-serif" style={{ fontStyle: "italic", color: muted, fontSize: 15, marginTop: 10 }}>
                    {settings.tagline}
                </div>
                <div style={{ width: 48, height: 1, background: brass, margin: "20px auto 0" }} />
            </div>

            {/* Category tabs (Fixed on scroll) */}
            <div
                style={{
                    position: "sticky",
                    top: 0,
                    zIndex: 30,
                    background: "rgba(21, 17, 13, 0.95)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    borderBottom: `1px solid ${line}`,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
                }}
            >
                <div
                    className="lm-scrollbar"
                    style={{
                        display: "flex",
                        gap: 24,
                        overflowX: "auto",
                        padding: "16px 24px",
                        maxWidth: 720,
                        margin: "0 auto",
                    }}
                >
                    {categoryNames.map((c) => (
                        <button
                            key={c}
                            onClick={() => scrollToCategory(c)}
                            className="lm-tab"
                            style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                whiteSpace: "nowrap",
                                fontFamily: "'Inter', sans-serif",
                                fontSize: 13,
                                letterSpacing: 1,
                                textTransform: "uppercase",
                                color: activeCategory === c ? brass : muted,
                                paddingBottom: 6,
                                borderBottom: activeCategory === c ? `2px solid ${brass}` : "2px solid transparent",
                                fontWeight: activeCategory === c ? 600 : 400,
                                transition: "color 0.2s, border-color 0.2s",
                            }}
                        >
                            {c === "all" ? "All" : c}
                        </button>
                    ))}
                </div>
            </div>

            {/* Search bar */}
            <div style={{ maxWidth: 640, margin: "0 auto", padding: "18px 24px 4px" }}>
                <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                    <Search
                        size={15}
                        style={{ position: "absolute", left: 14, color: searchQuery ? brass : muted, pointerEvents: "none" }}
                    />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search dishes, drinks, spirits, or flavors..."
                        style={{
                            width: "100%",
                            background: bgPanel,
                            border: `1px solid ${searchQuery ? brass : line}`,
                            color: cream,
                            borderRadius: 22,
                            padding: "10px 38px 10px 38px",
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 13,
                            outline: "none",
                            transition: "border-color 0.2s ease",
                        }}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery("")}
                            style={{
                                position: "absolute",
                                right: 12,
                                background: "none",
                                border: "none",
                                color: muted,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                padding: 4,
                            }}
                            title="Clear search"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>
                {searchQuery && (
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, padding: "0 6px", fontSize: 12, color: muted }}>
                        <span>
                            Found <strong style={{ color: brass }}>{visibleItems.length}</strong> {visibleItems.length === 1 ? "item" : "items"} matching "{searchQuery}"
                        </span>
                        <button
                            onClick={() => setSearchQuery("")}
                            style={{ background: "none", border: "none", color: brass, fontSize: 12, cursor: "pointer", textDecoration: "underline" }}
                        >
                            Clear
                        </button>
                    </div>
                )}
            </div>

            {/* Menu list */}
            <div style={{ maxWidth: 640, margin: "0 auto", padding: "12px 24px 40px" }}>
                {visibleItems.length === 0 && (
                    <div style={{ color: muted, textAlign: "center", padding: "48px 0", fontSize: 14 }}>
                        {searchQuery ? (
                            <div>
                                <div style={{ fontSize: 16, color: cream, marginBottom: 6 }}>No items found</div>
                                <div style={{ fontSize: 13, color: muted, marginBottom: 14 }}>
                                    We couldn't find anything matching "<span style={{ color: brass }}>{searchQuery}</span>"
                                    {activeCategory !== "all" && ` in ${activeCategory}`}.
                                </div>
                                <button
                                    onClick={() => setSearchQuery("")}
                                    style={{
                                        background: "none",
                                        border: `1px solid ${brass}`,
                                        color: brass,
                                        borderRadius: 6,
                                        padding: "6px 14px",
                                        fontSize: 12,
                                        cursor: "pointer",
                                    }}
                                >
                                    Clear search
                                </button>
                            </div>
                        ) : (
                            "Nothing in this category yet."
                        )}
                    </div>
                )}
                {(() => {
                    // Group visibleItems by category, preserving order
                    const groups = [];
                    const seen = {};
                    visibleItems.forEach((item) => {
                        if (!seen[item.category]) {
                            seen[item.category] = true;
                            groups.push({ category: item.category, items: [] });
                        }
                        groups[groups.length - 1].items.push(item);
                    });
                    return groups.map((group) => (
                        <div key={group.category}>
                            {/* Category section header */}
                            <div
                                ref={(el) => { sectionRefs.current[group.category] = el; }}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                    padding: "28px 8px 10px",
                                }}>
                                <div style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    letterSpacing: 2.5,
                                    textTransform: "uppercase",
                                    color: brass,
                                    whiteSpace: "nowrap",
                                }}>
                                    {group.category}
                                </div>
                                <div style={{ flex: 1, height: 1, background: line }} />
                            </div>
                            {/* Items in this category */}
                            {group.items.map((item) => (
                                <div
                                    key={item.id}
                                    className="lm-row"
                                    style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, padding: "14px 8px", borderBottom: `1px solid ${line}` }}
                                >
                                    <div style={{ flex: 1 }}>
                                        <div className="lm-serif" style={{ fontSize: 17, color: cream, marginBottom: 4 }}>{item.name}</div>
                                        {item.description && <div style={{ fontSize: 13, color: muted, lineHeight: 1.5 }}>{item.description}</div>}
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", minWidth: 96 }}>
                                        <div className="lm-mono" style={{ fontSize: 15, color: cream }}>{naira(item.price)}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ));
                })()}
            </div>

            {/* Admin toggle */}
            <button
                onClick={() => (authed ? setAdminOpen((o) => !o) : setAdminOpen(true))}
                style={{
                    position: "fixed", top: 16, right: 16, background: bgPanel, border: `1px solid ${line}`,
                    color: muted, borderRadius: 20, padding: "7px 12px", fontSize: 12, display: "flex",
                    alignItems: "center", gap: 6, cursor: "pointer", zIndex: 40,
                }}
            >
                {authed ? <Unlock size={13} /> : <Lock size={13} />} Admin
            </button>

            {/* Back to top button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                style={{
                    position: "fixed",
                    bottom: 28,
                    right: 20,
                    zIndex: 40,
                    background: brass,
                    border: "none",
                    borderRadius: "50%",
                    width: 44,
                    height: 44,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 4px 18px rgba(0,0,0,0.4)",
                    opacity: showBackToTop ? 1 : 0,
                    pointerEvents: showBackToTop ? "auto" : "none",
                    transform: showBackToTop ? "translateY(0)" : "translateY(12px)",
                    transition: "opacity 0.25s ease, transform 0.25s ease",
                }}
                aria-label="Back to top"
            >
                {/* Chevron up arrow */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={bgDeep} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="18 15 12 9 6 15" />
                </svg>
            </button>

            {/* Admin panel */}
            {adminOpen && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 60, display: "flex", justifyContent: "flex-end" }}>
                    <div style={{ width: "100%", maxWidth: 420, background: bgPanel, height: "100%", overflowY: "auto", padding: 24, borderLeft: `1px solid ${line}` }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <div className="lm-serif" style={{ fontSize: 20, color: cream }}>Admin</div>
                            <button onClick={() => setAdminOpen(false)} style={{ background: "none", border: "none", color: muted, cursor: "pointer" }}>
                                <X size={18} />
                            </button>
                        </div>

                        {!authed ? (
                            <div>
                                <div style={{ fontSize: 13, color: muted, marginBottom: 10 }}>Enter admin PIN to edit the menu.</div>
                                <input
                                    className="lm-input"
                                    type="password"
                                    value={pinInput}
                                    onChange={(e) => setPinInput(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && tryUnlock()}
                                    placeholder="PIN"
                                />
                                {pinError && <div style={{ color: "#c96060", fontSize: 12, marginTop: 8 }}>{pinError}</div>}
                                <button
                                    onClick={tryUnlock}
                                    style={{ marginTop: 12, background: brass, color: bgDeep, border: "none", borderRadius: 6, padding: "9px 16px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}
                                >
                                    Unlock
                                </button>
                            </div>
                        ) : (
                            <div>
                                {/* Lounge settings */}
                                <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: `1px solid ${line}` }}>
                                    <div className="lm-serif" style={{ fontSize: 14, color: brass, marginBottom: 10 }}>Lounge settings</div>
                                    <label style={{ fontSize: 11, color: muted, display: "block", marginBottom: 4 }}>Lounge name</label>
                                    <input className="lm-input" value={settings.loungeName} onChange={(e) => persistSettings({ ...settings, loungeName: e.target.value })} style={{ marginBottom: 10 }} />
                                    <label style={{ fontSize: 11, color: muted, display: "block", marginBottom: 4 }}>Tagline</label>
                                    <input className="lm-input" value={settings.tagline} onChange={(e) => persistSettings({ ...settings, tagline: e.target.value })} style={{ marginBottom: 10 }} />
                                    <label style={{ fontSize: 11, color: muted, display: "block", marginBottom: 4 }}>Admin PIN</label>
                                    <input className="lm-input" value={settings.pin} onChange={(e) => persistSettings({ ...settings, pin: e.target.value })} />
                                </div>

                                {/* Categories Management */}
                                <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: `1px solid ${line}` }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                                        <div className="lm-serif" style={{ fontSize: 14, color: brass }}>Categories</div>
                                        <button onClick={startNewCategory} style={{ background: "none", border: `1px solid ${brass}`, color: brass, borderRadius: 6, padding: "5px 10px", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                                            <Plus size={12} /> New category
                                        </button>
                                    </div>

                                    {catNote && <div style={{ color: "#7fbf8a", fontSize: 12, marginBottom: 10 }}>{catNote}</div>}

                                    {editingCatId && catDraft && (
                                        <div style={{ background: bgDeep, border: `1px solid ${brass}`, borderRadius: 8, padding: 14, marginBottom: 16 }}>
                                            <label style={{ fontSize: 11, color: muted, display: "block", marginBottom: 4 }}>Category Name</label>
                                            <input className="lm-input" value={catDraft.name} onChange={(e) => setCatDraft({ ...catDraft, name: e.target.value })} style={{ marginBottom: 12 }} placeholder="e.g. Desserts" />
                                            <div style={{ display: "flex", gap: 8 }}>
                                                <button onClick={saveCategoryDraft} style={{ background: brass, color: bgDeep, border: "none", borderRadius: 6, padding: "8px 14px", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontWeight: 500 }}>
                                                    <Save size={12} /> Save Category
                                                </button>
                                                <button onClick={() => { setEditingCatId(null); setCatDraft(null); }} style={{ background: "none", border: `1px solid ${line}`, color: muted, borderRadius: 6, padding: "8px 14px", fontSize: 12, cursor: "pointer" }}>
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {categories.map((cat) => (
                                        <div key={cat.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${line}` }}>
                                            <div style={{ fontSize: 13, color: cream }}>{cat.name}</div>
                                            <div style={{ display: "flex", gap: 6 }}>
                                                <button onClick={() => startEditCategory(cat)} style={{ background: "none", border: "none", color: brass, cursor: "pointer" }}>
                                                    <PenLine size={15} />
                                                </button>
                                                <button onClick={() => deleteCategory(cat.id)} style={{ background: "none", border: "none", color: "#c96060", cursor: "pointer" }}>
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Menu Items Management */}
                                <div>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                                        <div className="lm-serif" style={{ fontSize: 14, color: brass }}>Menu items</div>
                                        <button onClick={startNew} style={{ background: "none", border: `1px solid ${brass}`, color: brass, borderRadius: 6, padding: "5px 10px", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                                            <Plus size={12} /> New item
                                        </button>
                                    </div>

                                    {saveNote && <div style={{ color: "#7fbf8a", fontSize: 12, marginBottom: 10 }}>{saveNote}</div>}

                                    {editingId && draft && (
                                        <div style={{ background: bgDeep, border: `1px solid ${brass}`, borderRadius: 8, padding: 14, marginBottom: 16 }}>
                                            <label style={{ fontSize: 11, color: muted, display: "block", marginBottom: 4 }}>Name</label>
                                            <input className="lm-input" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} style={{ marginBottom: 8 }} />
                                            <label style={{ fontSize: 11, color: muted, display: "block", marginBottom: 4 }}>Description</label>
                                            <textarea className="lm-input" rows={2} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} style={{ marginBottom: 8, resize: "vertical" }} />

                                            <label style={{ fontSize: 11, color: muted, display: "block", marginBottom: 4 }}>Category</label>
                                            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                                                <select className="lm-input" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                                                    {categories.map((c) => (
                                                        <option key={c.id} value={c.name} style={{ background: bgDeep, color: cream }}>
                                                            {c.name}
                                                        </option>
                                                    ))}
                                                </select>
                                                <button onClick={startNewCategory} style={{ background: "none", border: `1px solid ${brass}`, color: brass, borderRadius: 6, padding: "0 10px", fontSize: 11, cursor: "pointer", whiteSpace: "nowrap" }}>
                                                    + Category
                                                </button>
                                            </div>

                                            <label style={{ fontSize: 11, color: muted, display: "block", marginBottom: 4 }}>Price ({"\u20a6"})</label>
                                            <input
                                                className="lm-input"
                                                type="text"
                                                inputMode="numeric"
                                                value={draft.price}
                                                onChange={(e) => setDraft({ ...draft, price: formatPriceInput(e.target.value) })}
                                                style={{ marginBottom: 12 }}
                                                placeholder="0"
                                            />
                                            <div style={{ display: "flex", gap: 8 }}>
                                                <button onClick={saveDraft} style={{ background: brass, color: bgDeep, border: "none", borderRadius: 6, padding: "8px 14px", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontWeight: 500 }}>
                                                    <Save size={12} /> Save Item
                                                </button>
                                                <button onClick={() => { setEditingId(null); setDraft(null); }} style={{ background: "none", border: `1px solid ${line}`, color: muted, borderRadius: 6, padding: "8px 14px", fontSize: 12, cursor: "pointer" }}>
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {itemGroups.map((group) => {
                                        const isCollapsed = collapsedCategories[group.category] !== false;
                                        return (
                                            <div key={group.category} style={{ marginBottom: 12 }}>
                                                <button
                                                    onClick={() => toggleCategory(group.category)}
                                                    aria-expanded={!isCollapsed}
                                                    style={{
                                                        width: "100%",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 6,
                                                        background: "none",
                                                        border: "none",
                                                        borderBottom: `1px solid ${line}`,
                                                        color: brass,
                                                        padding: "10px 0 8px",
                                                        cursor: "pointer",
                                                        textAlign: "left",
                                                    }}
                                                >
                                                    {isCollapsed ? <ChevronRight size={15} /> : <ChevronDown size={15} />}
                                                    <span className="lm-serif" style={{ fontSize: 14 }}>{group.category}</span>
                                                    <span style={{ color: muted, fontSize: 11, marginLeft: "auto" }}>
                                                        {group.items.length} {group.items.length === 1 ? "item" : "items"}
                                                    </span>
                                                </button>
                                                {!isCollapsed && group.items.length === 0 && (
                                                    <div style={{ color: muted, fontSize: 12, padding: "12px 0" }}>No items in this category.</div>
                                                )}
                                                {!isCollapsed && group.items.map((item) => (
                                                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${line}` }}>
                                                        <div>
                                                            <div style={{ fontSize: 13, color: cream }}>{item.name}</div>
                                                            <div className="lm-mono" style={{ fontSize: 11, color: muted }}>{item.category} · {naira(item.price)}</div>
                                                        </div>
                                                        <div style={{ display: "flex", gap: 6 }}>
                                                            <button onClick={() => startEdit(item)} style={{ background: "none", border: "none", color: brass, cursor: "pointer" }} aria-label={`Edit ${item.name}`}>
                                                                <PenLine size={15} />
                                                            </button>
                                                            <button onClick={() => deleteItem(item.id)} style={{ background: "none", border: "none", color: "#c96060", cursor: "pointer" }} aria-label={`Delete ${item.name}`}>
                                                                <Trash2 size={15} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
