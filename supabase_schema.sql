-- SQL Schema for Casa Bella Lounge Supabase database

-- 1. Table for Menu Items
CREATE TABLE IF NOT EXISTS menu_items (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS & Add Public Access Policies for Menu Items
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read menu_items" ON menu_items FOR SELECT USING (true);
CREATE POLICY "Allow public insert menu_items" ON menu_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update menu_items" ON menu_items FOR UPDATE USING (true);
CREATE POLICY "Allow public delete menu_items" ON menu_items FOR DELETE USING (true);

-- 2. Table for Lounge Settings
CREATE TABLE IF NOT EXISTS lounge_settings (
  id INT PRIMARY KEY DEFAULT 1,
  lounge_name TEXT NOT NULL,
  tagline TEXT,
  whatsapp_number TEXT,
  pin TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS & Add Public Access Policies for Lounge Settings
ALTER TABLE lounge_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read lounge_settings" ON lounge_settings FOR SELECT USING (true);
CREATE POLICY "Allow public insert lounge_settings" ON lounge_settings FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update lounge_settings" ON lounge_settings FOR UPDATE USING (true);

-- Initial seed data for lounge settings
INSERT INTO lounge_settings (id, lounge_name, tagline, whatsapp_number, pin)
VALUES (1, 'Casa Bella Lounge', 'Where every evening feels like home', '', '202727')
ON CONFLICT (id) DO NOTHING;

-- 3. Table for Categories
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS & Add Public Access Policies for Categories
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public insert categories" ON categories FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update categories" ON categories FOR UPDATE USING (true);
CREATE POLICY "Allow public delete categories" ON categories FOR DELETE USING (true);

-- Initial seed data for categories
INSERT INTO categories (id, name)
VALUES 
  ('cat_f1', 'Starters & Bar Bites'),
  ('cat_f2', 'Pepper Soups'),
  ('cat_f3', 'Native Kitchen'),
  ('cat_f4', 'Grills & Signature Mains'),
  ('cat_f5', 'Pasta Collection'),
  ('cat_f6', 'Peppered Specials'),
  ('cat_f7', 'Signature Platters'),
  ('cat_mk', 'Mocktails'),
  ('cat_ck', 'Cocktails'),
  ('cat_1', 'Mixer'),
  ('cat_2', 'Shisha Flavor'),
  ('cat_3', 'Vodka'),
  ('cat_4', 'Champang'),
  ('cat_5', 'Whiskey'),
  ('cat_6', 'Cognac'),
  ('cat_7', 'Tequila'),
  ('cat_8', 'Wine'),
  ('cat_9', 'Sides')
ON CONFLICT (id) DO NOTHING;

-- Initial seed data for menu items
INSERT INTO menu_items (id, category, name, description, price)
VALUES
  ('sb1', 'Starters & Bar Bites', 'FIRE WINGS', 'Tender chicken wings tossed in your choice of BBQ, Sweet Chilli, Buffalo or Casabella Pepper Glaze. Served with our signature house dip', 15000),
  ('sb2', 'Starters & Bar Bites', 'SUNSET CHICKEN TACOS', 'Three soft tortillas filled with grilled chicken, fresh vegetables, cheese and Casabella signature sauce.', 16500),
  ('sb3', 'Starters & Bar Bites', 'CASA BEEF TACOS', 'Soft tacos loaded with seasoned beef strips, fresh vegetables and spicy house dressing.', 18000),
  ('sb4', 'Starters & Bar Bites', 'CASA FISH TACOS', 'Seasoned fish fillets wrapped in soft tortillas with fresh slaw, lime dressing and spicy mayo.', 18500),
  ('sb5', 'Starters & Bar Bites', 'LOADED CASA FRIES', 'Golden fries topped with peppered chicken, cheese sauce, herbs and signature dressing.', 14000),
  ('sb6', 'Starters & Bar Bites', 'PEPPERED SNAIL INDULGENCE', 'Peppered snails served with sweet plantain cubes, yam bites and Casabella pepper sauce.', 22000),
  ('sb7', 'Starters & Bar Bites', 'CRISPY CHICKEN STRIPS', 'Golden fried chicken strips served with garlic dip and sweet chilli sauce.', 12500),
  ('ps1', 'Pepper Soups', 'THE HUNTER''S POT', 'Rich goat meat pepper soup prepared with carefully selected native herbs and spices.', 15000),
  ('ps2', 'Pepper Soups', 'FISHERMAN''S COMFORT', 'Fresh catfish pepper soup infused with aromatic local spices.', 17000),
  ('ps3', 'Pepper Soups', 'CROAKER PEPPER POT', 'Fresh croaker fish simmered in a rich pepper soup broth.', 18500),
  ('ps4', 'Pepper Soups', 'CHICKEN PEPPER SOUP', 'Tender chicken cooked in traditional pepper soup spices.', 14000),
  ('ps5', 'Pepper Soups', 'ASSORTED MEAT PEPPER SOUP', 'A hearty blend of assorted meats in a rich pepper soup broth.', 15000),
  ('ps6', 'Pepper Soups', 'SEA TREASURE PEPPER SOUP', 'A luxurious seafood pepper soup featuring prawns, fish and shellfish.', 16500),
  ('nk1', 'Native Kitchen', 'CASABULLA SPECIAL', 'Soft amala served with rich ewedu, gbegiri, assorted meat and traditional stew.', 18000),
  ('nk2', 'Native Kitchen', 'CASA OFADA ROYALE', 'Premium Ofada rice served with rich ayamase sauce, plantain, assorted proteins and boiled egg.', 20000),
  ('nk3', 'Native Kitchen', 'HERITAGE NATIVE RICE', 'Traditional native rice paired with tender peppered goat meat.', 18500),
  ('nk4', 'Native Kitchen', 'SMOKEHOUSE OFADA FISH', 'Ofada rice served alongside perfectly grilled croaker fish, plantain and signature green pepper sauce.', 28000),
  ('nk5', 'Native Kitchen', 'CASA VILLAGE FEAST', 'Poundo wrap served with rich egusi soup, assorted meat and fresh fish.', 24000),
  ('nk6', 'Native Kitchen', 'CHIEF''S NKWOBI', 'Tender cow foot delicately prepared in traditional palm oil sauce.', 15000),
  ('nk7', 'Native Kitchen', 'ISI EWU DELUXE', 'Traditional goat head delicacy prepared with premium native spices.', 15000),
  ('gm1', 'Grills & Signature Mains', 'CASABELLA JOLLOF AFFAIR', 'Smoky signature jollof rice served with glazed grilled chicken, fried plantain and house salad.', 20000),
  ('gm2', 'Grills & Signature Mains', 'THE TURKEY AFFAIR', 'Signature jollof rice paired with lemon-glazed turkey and sweet fried plantain.', 22000),
  ('gm3', 'Grills & Signature Mains', 'COASTLINE SEAFOOD RICE', 'Rich seafood rice loaded with prawns, fish and vegetables.', 25000),
  ('gm4', 'Grills & Signature Mains', 'CASA OCEAN GRILL', 'Whole grilled croaker fish marinated in herbs and spices, served with two sides of your choice.', 32000),
  ('gm5', 'Grills & Signature Mains', 'FIREWOOD CHICKEN SUPREME', 'Perfectly grilled chicken glazed with Casabella pepper sauce and served with premium sides.', 25000),
  ('gm6', 'Grills & Signature Mains', 'SURULERE GRILL MASTER', 'A combination of grilled chicken, turkey, peppered gizzard and signature sides.', 28000),
  ('pa1', 'Pasta Collection', 'SPICY CHICKEN ALFREDO', 'Creamy Alfredo pasta tossed with grilled chicken, mushrooms and parmesan cheese.', 28000),
  ('pa2', 'Pasta Collection', 'CASA SHRIMP ALFREDO', 'Creamy pasta loaded with succulent shrimp and finished with fresh herbs.', 30000),
  ('pa3', 'Pasta Collection', 'SEAFOOD INDULGENCE PASTA', 'Premium seafood pasta featuring prawns, shrimp and fish in a rich creamy sauce.', 35000),
  ('pa4', 'Pasta Collection', 'STIR-FRIED SPAGHETTI', 'Spaghetti stir-fried with vegetables and your choice of chicken or beef.', 18000),
  ('pa5', 'Pasta Collection', 'MARINARA PASTA', 'Your choice of pasta tossed in Casabella''s slow-cooked tomato marinara sauce.', 22000),
  ('psp1', 'Peppered Specials', 'MIDNIGHT ASUN', 'Tender goat meat sautéed in spicy pepper sauce and native seasonings.', 14000),
  ('psp2', 'Peppered Specials', 'PEPPERED GIZZARD SUPREME', 'Tender fried gizzards tossed in rich pepper sauce.', 13000),
  ('psp3', 'Peppered Specials', 'GIZDO MANIA', 'A flavorful combination of peppered gizzard and sweet fried plantain.', 14000),
  ('psp4', 'Peppered Specials', 'CASA PEPPERED TURKEY', 'Juicy turkey cuts glazed in Casabella pepper sauce.', 10500),
  ('sp1', 'Signature Platters', 'THE CASA CHILL BOARD (Serves 2-3 Guests)', 'Chicken Wings, Peppered Gizzard, Sweet Potato Wedges, Plantain Cubes, Onion Rings, House Slaw, Signature Dips', 40000),
  ('sp2', 'Signature Platters', 'THE CREW TABLE (Serves 4-5 Guests)', 'Chicken Wings, Asun, Chicken Tacos, Lemon Glazed Turkey, Loaded Fries, Plantain Boats, Signature Sauces', 65000),
  ('sp3', 'Signature Platters', 'THE SURULERE SOCIAL (Serves 4-6 Guests)', 'Grilled Croaker Fish, Chicken Wings, Peppered Gizzard, Asun, Chicken Tacos, Sweet Potato Wedges, Plantain Boats, 2 Portions Signature Jollof Rice, House Sauces', 85000),
  ('sp4', 'Signature Platters', 'CASA SEAFOOD EXPERIENCE (Serves 4-6 Guests)', 'Grilled Jumbo Prawns, Grilled Croaker Fish, Seafood Butter Sauce, Coconut Rice, Sautéed Vegetables, Fried Plantain, Lemon Herb Sauce', 95000),
  ('sp5', 'Signature Platters', 'THE SNAIL SOCIETY (Serves 3-5 Guests)', 'Peppered Snails, Chicken Wings, Yam Bites, Sweet Potato Wedges, Plantain Cubes, Signature Pepper Sauce, House Dips', 85000),
  ('sp6', 'Signature Platters', 'CASABELLA ROYAL FEAST (Serves 6-8 Guests)', 'Whole Grilled Croaker, Firewood Chicken, Lemon Glazed Turkey, Asun, Chicken Wings, Chicken Tacos, Signature Jollof Rice, Coconut Rice, Plantain Boats, Premium Sauces', 135000),
  ('sp7', 'Signature Platters', 'CASA BELLA GRANDE VIP CELEBRATION FEAST (Serves 8-12 Guests)', 'Whole Grilled Croaker, Jumbo Prawns, Peppered Snails, Firewood Chicken, Asun, Chicken Wings, Chicken Tacos, Signature Jollof Rice, Coconut Rice, Native Rice, Plantain Boats, Premium Signature Sauces', 195000),
  ('mk1', 'Mocktails', 'Tropical Sunset', 'Pineapple juice, orange juice, grenadine, ice', 8000),
  ('mk2', 'Mocktails', 'Virgin Mojito', 'Mint leaves, lime juice, sugar syrup, soda water', 8000),
  ('mk3', 'Mocktails', 'Blue Lagoon Mocktail', 'Blue curaçao syrup, lemonade, lime juice', 8000),
  ('mk4', 'Mocktails', 'Strawberry Basil Cooler', 'Strawberries, basil leaves, lemon juice, sugar syrup, soda water', 8500),
  ('mk5', 'Mocktails', 'Cucumber Mint Splash', 'Cucumber slices, mint leaves, lime juice, soda water', 8000),
  ('mk6', 'Mocktails', 'Mango Passion Fizz', 'Mango puree, passion fruit syrup, soda water', 8000),
  ('mk7', 'Mocktails', 'Watermelon Breeze', 'Watermelon juice, lime juice, mint garnish', 8000),
  ('mk8', 'Mocktails', 'Coconut Paradise', 'Coconut cream, pineapple juice, coconut syrup', 8000),
  ('mk9', 'Mocktails', 'Berry Lemon Sparkler', 'Mixed berries, lemon juice, sugar syrup, soda water', 8500),
  ('mk10', 'Mocktails', 'Ginger Citrus Punch', 'Orange juice, lemon juice, ginger syrup, soda water', 8500),
  ('ck1', 'Cocktails', 'Mojito', 'White rum, lime juice, sugar, mint leaves, soda water', 10000),
  ('ck2', 'Cocktails', 'Margarita', 'Tequila, triple sec, lime juice', 12000),
  ('ck3', 'Cocktails', 'Cosmopolitan', 'Vodka, triple sec, lime juice, cranberry juice', 10000),
  ('ck4', 'Cocktails', 'Daiquiri', 'White rum, lime juice, simple syrup', 10000),
  ('ck5', 'Cocktails', 'Whiskey Sour', 'Whiskey, lemon juice, sugar syrup', 12000),
  ('ck6', 'Cocktails', 'Long Island Iced Tea', 'Vodka, gin, tequila, white rum, triple sec, lemon juice, cola', 15000),
  ('ck7', 'Cocktails', 'Pina Colada', 'White rum, pineapple juice, coconut cream', 10000),
  ('ck8', 'Cocktails', 'Tequila Sunrise', 'Tequila, orange juice, grenadine', 10000),
  ('ck9', 'Cocktails', 'Negroni', 'Gin, campari, sweet vermouth', 10000),
  ('ck10', 'Cocktails', 'Old Fashioned', 'Whiskey, sugar, bitters', 10000),
  ('m1', 'Mixer', 'COKE/SPIRIT/TONIC/SODA', 'Chilled classic carbonated soft drink or premium mixer', 2000),
  ('m2', 'Mixer', 'WATER', 'Pure still mineral water, served chilled', 2000),
  ('m3', 'Mixer', 'CRANBERRY', 'Refreshing tangy cranberry juice blend', 3000),
  ('m4', 'Mixer', 'RED BULL', 'Premium energy drink to spark your night', 4000),
  ('m5', 'Mixer', 'ORANGE / GRAPE JUICE', 'Freshly squeezed chilled fruit juice', 5000),
  ('sh1', 'Shisha Flavor', 'Mint', 'Cool and invigorating classic mint herbal hookah blend', 15000),
  ('sh2', 'Shisha Flavor', 'Strawberry', 'Sweet and aromatic ripe strawberry flavor', 15000),
  ('sh3', 'Shisha Flavor', 'Ice and mint', 'Sub-zero chilled mint sensation with rich smooth smoke', 15000),
  ('sh4', 'Shisha Flavor', 'Mango', 'Exotic tropical sweet mango essence', 15000),
  ('sh5', 'Shisha Flavor', 'Orange', 'Zesty citrus blast of ripe sun-kissed orange', 15000),
  ('sh6', 'Shisha Flavor', 'Chocolate', 'Indulgent rich dark chocolate hookah blend', 15000),
  ('sh7', 'Shisha Flavor', 'Double apple', 'Traditional anise-infused crisp double apple flavor', 15000),
  ('v1', 'Vodka', 'JAGERMEISTER', 'Iconic German herbal liqueur blended with 56 botanicals', 55000),
  ('v2', 'Vodka', 'TANQUERAY', 'London dry gin crafted with juniper, coriander, and angelica', 90000),
  ('v3', 'Vodka', 'BOMBAY', 'Vibrant sapphire gin infused with 10 hand-selected botanicals', 50000),
  ('v4', 'Vodka', 'CIROC', 'Ultra-premium French vodka distilled five times from fine grapes', 80000),
  ('ch1', 'Champang', 'BLUE NUN SILVER', 'Elegant sparkling wine with crisp fruity aromas', 45000),
  ('ch2', 'Champang', 'BLUE NUN GOLD', 'Luxury sparkling wine infused with real 24k gold flakes', 60000),
  ('ch3', 'Champang', 'ANGELUS', 'Smooth French sparkling champagne with subtle honey notes', 80000),
  ('ch4', 'Champang', 'BELAIRE ROSE', 'Stunning French sparkling rosé with aromas of strawberry and blackcurrant', 100000),
  ('ch5', 'Champang', 'MOET BRUT', 'Classic Imperial Brut champagne with crisp apple and white citrus notes', 140000),
  ('ch6', 'Champang', 'MOET ROSE', 'Radiant and glamorous champagne with vibrant red berry notes', 180000),
  ('ch7', 'Champang', 'VEUVE CLICQUOT', 'Signature yellow label champagne with crisp fruit and brioche notes', 170000),
  ('ch8', 'Champang', 'VEUVE RICH', 'Rich custom champagne crafted specifically for mixology over ice', 240000),
  ('ch9', 'Champang', 'G.H MUMM', 'Cordon Rouge champagne with vibrant acidity and vanilla undertones', 155000),
  ('ch10', 'Champang', 'AGE OF SPACE GOLD', 'Prestigious luxury champagne presented in a gold collector bottle', 900000),
  ('w1', 'Whiskey', 'JAMESON BLACK BARREL', 'Triple-distilled Irish whiskey aged in double-charred oak barrels', 70000),
  ('w2', 'Whiskey', 'CHIVAS 15 YRS', 'Rich blended Scotch whisky selectively finished in Grande Champagne Cognac casks', 110000),
  ('w3', 'Whiskey', 'CHIVA 18YRS', 'Complex 85-flavor note blended Scotch whisky with velvety dark chocolate finish', 130000),
  ('w4', 'Whiskey', 'GLENFIDDICH 12YRS', 'Signature single malt Scotch with fresh pear and subtle oak notes', 100000),
  ('w5', 'Whiskey', 'GLENFIDDICH 15YRS', 'Solera vat matured single malt with warm spice and honey notes', 130000),
  ('w6', 'Whiskey', 'GLENFIDDICH 18YRS', 'Rich oak aged single malt with dried fruit and elegant cinnamon spice', 200000),
  ('w7', 'Whiskey', 'GLENFIDDICH 21YRS', 'Exquisite single malt finished in Caribbean rum casks for sweet fig notes', 500000),
  ('w8', 'Whiskey', 'GLENLIVET 15YRS', 'French oak Reserve single malt with rich spicy oak character', 135000),
  ('w9', 'Whiskey', 'JACK DANIELS', 'Tennessee whiskey charcoal mellowed drop by drop for classic smoothness', 60000),
  ('w10', 'Whiskey', 'BLACK LABEL', 'Iconic Johnnie Walker 12-year blended Scotch with deep smoky complexity', 80000),
  ('w11', 'Whiskey', 'MONKEY SHOULDER', 'Smooth and rich 100% malt Scotch whisky made for mixing', 80000),
  ('w12', 'Whiskey', 'SINGLETON 12YRS', 'Smooth Speyside single malt with luscious fruit and toasted nut flavors', 100000),
  ('w13', 'Whiskey', 'OBSERVATORY', 'Single grain 20-year Scotch whisky with subtle vanilla and orange notes', 70000),
  ('cg1', 'Cognac', 'MARTELL VS', 'Smooth and fruity cognac with vibrant notes of plum and apricot', 90000),
  ('cg2', 'Cognac', 'MARTELL BLUE SWIFT', 'VSOP cognac finished in Kentucky bourbon casks for toasted oak richness', 140000),
  ('cg3', 'Cognac', 'MARTEL XO', 'Prestigious blend of Grande Champagne and Borderies eaux-de-vie', 550000),
  ('cg4', 'Cognac', 'HENNESSY VS', 'World-renowned bold cognac with toasted oak and fruity spice aromas', 90000),
  ('cg5', 'Cognac', 'HENNESSY VSOP', 'Harmonious blend of 60 eaux-de-vie with subtle vanilla and cinnamon notes', 160000),
  ('cg6', 'Cognac', 'HENNESSY XO', 'Extra Old cognac with deep mahogany hues, rich candied fruit, and dark cocoa', 600000),
  ('cg7', 'Cognac', 'REMY MARTIN VSOP', 'Iconic Fine Champagne Cognac with elegant aromas of vanilla and ripe peach', 120000),
  ('cg8', 'Cognac', 'REMY MARTIN 1738', 'Royal Accord cognac aged in toasted oak barrels for rich butterscotch notes', 160000),
  ('cg9', 'Cognac', 'REMY MARTIN XO', 'Exquisite blend of up to 400 eaux-de-vie with notes of passion fruit and floral spice', 460000),
  ('cg10', 'Cognac', 'O''USSE VSOP', 'D''USSÉ bold VSOP cognac naturally aged in Chateau de Cognac cellars', 135000),
  ('t1', 'Tequila', 'OMELCA BLANCO', 'Fresh blue agave tequila with crisp herbal and citrus notes', 70000),
  ('t2', 'Tequila', 'AMANI BLANCO', 'Artisanal 100% blue agave tequila with smooth peppery agave flavor', 180000),
  ('t3', 'Tequila', 'AMANI REPOSADO', 'Oak-matured 100% agave tequila with subtle vanilla and caramel notes', 200000),
  ('t4', 'Tequila', 'CASAMINGO BLANCO', 'Ultra-premium Casamigos blanco with sweet agave and crisp citrus finish', 500000),
  ('t5', 'Tequila', 'CASAMINGO REPOSSADO', 'Casamigos reposado aged 7 months in American white oak barrels', 330000),
  ('t6', 'Tequila', 'MAGNUN CASAMIGO', 'Magnum bottle of Casamigos premium tequila', 350000),
  ('t7', 'Tequila', 'DON JULIO REPOSADO', 'Golden reposado aged 8 months with hints of dark chocolate and vanilla', 305000),
  ('t8', 'Tequila', 'DON JULIO 1942', 'Legendary luxury añejo tequila handcrafted in small batches', 650000),
  ('t9', 'Tequila', 'PATRON BLANCO', 'Smooth Silver Patrón tequila distilled in small copper pot stills', 105000),
  ('t10', 'Tequila', 'VOLCAN', 'Volcán de Mi Tierra tequila blending lowland and highland blue agave', 125000),
  ('wn1', 'Wine', 'CARLO ROSSI', 'Smooth medium-bodied red wine with fresh berry notes', 40000),
  ('wn2', 'Wine', 'CARLOS ROSSI (WHITE)', 'Crisp light-bodied white wine with clean citrus aromas', 40000),
  ('wn3', 'Wine', 'ESCUDO ROJO', 'Refined Chilean red wine blend with ripe black fruit notes', 55000),
  ('wn4', 'Wine', 'FOUR COUSIN (RED)', 'Easy-drinking sweet red wine with rich ruby clarity', 40000),
  ('wn5', 'Wine', 'FOUR COUSIN (WHITE)', 'Refreshing sweet white wine with tropical fruit flavors', 40000),
  ('wn6', 'Wine', 'SANDERMAN', 'Rich ruby port wine with deep fruit intensity and smooth warm finish', 55000),
  ('sd1', 'Sides', 'Yam Fries', 'Crispy golden fried yam strips served with spicy house dip', 5000),
  ('sd2', 'Sides', 'Sweet Potato Wedges', 'Seasoned crispy sweet potato wedges baked to perfection', 5500),
  ('sd3', 'Sides', 'French Fries', 'Classic golden crispy potato fries sprinkled with sea salt', 5000),
  ('sd4', 'Sides', 'Fried Plantain', 'Sweet caramelized ripe plantain slices fried golden brown', 4500),
  ('sd5', 'Sides', 'Coleslaw', 'Fresh crunchy shredded cabbage and carrots in creamy house dressing', 5000),
  ('sd6', 'Sides', 'Sautéed Vegetables', 'Fresh garden vegetables lightly sautéed in herb garlic butter', 4500),
  ('sd7', 'Sides', 'Extra Pepper Sauce', 'Spicy homemade fiery chili pepper dipping sauce', 3000),
  ('sd8', 'Sides', 'Extra House Dip', 'Creamy signature lounge dipping sauce', 3000)
ON CONFLICT (id) DO NOTHING;
