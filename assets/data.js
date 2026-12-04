/* Tattva demo: real facts and the real dine-in menu.
   MENU AND PRICES: copied on 4 Dec 2026 from Tattva's public Petpooja QR menu (linked on its Google listing). Descriptions are short rewrites.
   Veg / non-veg marks are read from dish names and need the restaurant's confirmation. Everything under SAMPLE is invented for the demo. */
window.TATTVA = (function () {
  const INFO = {
    name: 'Tattva', dev: 'तत्त्व', line: 'The Modern Indian Bistro',
    motto: 'Heritage décor · Authentic flavours · Regal ambience',
    address: 'Bungalow No. 2, Napoleon Estate, beside VR Mall, Vesu, Surat, Gujarat 395007',
    phone: '074338 26004', tel: '+917433826004',
    ig: 'https://www.instagram.com/tattva_surat/', dm: 'https://ig.me/m/tattva_surat',
    maps: 'https://www.google.com/maps?cid=12169063678770965996',
    embed: 'https://maps.google.com/maps?q=21.1437249,72.7566781&z=16&output=embed',
    swiggy: 'https://www.swiggy.com/restaurants/tattva-non-veg-restro-and-cafe-vesu-koramangala-surat-1382522/dineout',
    rating: 4.6, ratings: 320, ratedOn: '4 Dec 2026',
    open: 12 * 60, close: 23 * 60 + 30, hours: '12:00 PM to 11:30 PM, every day'
  };

  /* [name, price, veg (1 veg, 0 non-veg, 2 choose), description, photo] */
  const RAW = {
    'coffee': ['Coffee', 'drinks', [
      ['Espresso', 285, 1, 'A short, dense shot.', 'c-espresso'],
      ['Americano', 285, 1, 'Espresso lengthened with hot water.', 'c-americano'],
      ['Cappuccino', 285, 1, 'Espresso under steamed milk and foam.', 'c-cappuccino'],
      ['Iced Americano', 380, 1, 'Espresso over ice, clean and sharp.', 'c-iced-americano'],
      ['Classic Cold Coffee', 380, 1, 'Cold, creamy and sweet.', 'c-cold-coffee'],
      ['Vietnamese Iced Coffee', 380, 1, 'Dark coffee over sweet milk and ice.', 'c-vietnamese'],
      ['Irish Frappe', 380, 1, 'Blended iced coffee with an Irish cream flavour.', 'c-irish-frappe']]],
    'shakes': ['Shakes & smoothies', 'drinks', [
      ['Coffee Chocolate Shake', 400, 1, 'Coffee and chocolate, thick and cold.', 'c-choco-shake'],
      ['Biscoff Cheese Shake', 400, 1, 'Biscoff and cream cheese.', ''],
      ['Mixed Berry Smoothie', 400, 1, 'Berries, blended.', '']]],
    'mocktails': ['Mocktails', 'drinks', [
      ['Spiced Jamun', 300, 1, 'Jamun with a spiced edge.', 'pour'],
      ['Mango Masala Fizz', 300, 1, 'Mango, masala and fizz.', 'mocktail'],
      ['Twisted Masala Fizz', 300, 1, 'A masala soda with a twist.', ''],
      ['Yuzu Chilli Mojito', 300, 1, 'Citrus, mint and a chilli lift.', ''],
      ['Orange Basil Mojito', 300, 1, 'Orange and basil over mint.', ''],
      ['Classic Mojito', 300, 1, 'Lime, mint, soda.', ''],
      ['Peach Iced Tea', 300, 1, 'Brewed tea with peach.', ''],
      ['Lemon Iced Tea', 300, 1, 'Brewed tea with lemon.', ''],
      ['Black Bull', 300, 1, 'A dark, charged cooler.', ''],
      ['Pina Colada', 300, 1, 'Pineapple and coconut.', ''],
      ['Fresh Lime Soda', 150, 1, 'Sweet, salted or both.', '']]],
    'indian-starters': ['Indian starters', 'food', [
      ['Mutton Chaap Masala', 570, 0, 'Tender mutton chops in a spicy, aromatic masala.', 'chaap'],
      ['Mutton Keema Pav', 570, 0, 'Spiced minced mutton with soft pav.', ''],
      ['Pepper Mutton (Dry)', 570, 0, 'Black pepper mutton, medium spicy.', ''],
      ['Chicken Keema Pav', 475, 0, 'Spiced minced chicken with soft pav.', ''],
      ['Pepper Chicken (Dry)', 428, 0, 'Black pepper chicken, medium spicy.', ''],
      ['Maratha Chicken', 428, 0, 'Sweet and spicy with garlic and coriander.', ''],
      ['Egg Keema Pav', 380, 0, 'Spiced egg keema with pav.', '']]],
    'tandoor': ['Tandoor', 'food', [
      ['Chicken Malai Tikka', 428, 0, 'Delhi-style creamy malai tikka.', 'tikka'],
      ['Tangri Kebab', 475, 0, 'Chicken drumsticks in yoghurt and spices.', 'tandoor'],
      ['Mutton Galouti Kebab', 523, 0, 'Lucknow-style, soft as silk.', 'kebab'],
      ['Peri Peri Chicken Tikka', 428, 0, 'Boneless chicken with peri peri heat.', ''],
      ['Chicken Nizami Tikka', 428, 0, 'Hyderabadi-style marinade.', ''],
      ['Basil Chicken Tikka', 428, 0, 'Pesto marinade, char-grilled.', ''],
      ['Pahadi Chicken Tikka', 428, 0, 'Mint and Indian spices.', ''],
      ['Kali Mirch Chicken Tikka', 428, 0, 'Black pepper and lemon.', ''],
      ['Junglee Murg Tikka', 428, 0, 'A fierce house tikka.', ''],
      ['Prawns Tikka', 523, 0, 'Classic red marinade.', ''],
      ['Basil Prawns Tikka', 523, 0, 'Pesto prawns, char-grilled.', ''],
      ['Tandoori Fish Tikka', 428, 0, 'Classic red marinade.', ''],
      ['Basil Fish Tikka', 428, 0, 'Pesto fish, char-grilled.', ''],
      ['Paneer Tikka', 427, 1, 'The classic red paneer tikka.', ''],
      ['Khade Masale Ka Paneer', 427, 1, 'Whole spices and yoghurt.', ''],
      ['Basil Paneer Tikka', 427, 1, 'Basil-flavoured paneer.', ''],
      ['Pahadi Paneer Tikka', 427, 1, 'Mint-flavoured paneer.', ''],
      ['Tandoori Mushroom', 410, 1, 'Yoghurt-marinated, from the tandoor.', '']]],
    'mains': ['Main course', 'food', [
      ['Champaran Mutton', 570, 0, 'Traditional mutton in a spicy red gravy.', ''],
      ['Butter Chicken', 475, 0, 'It needs no introduction.', ''],
      ['Mutton Nalli Nihari', 570, 0, 'Slow-simmered shanks in a deep gravy.', 'handi'],
      ['Mutton Ghee Roast', 570, 0, 'Mangalorean red chillies and ghee.', ''],
      ['Mutton Rogan Josh', 570, 0, 'Kashmiri-style and aromatic.', ''],
      ['Chicken Ghee Roast', 523, 0, 'Fiery Mangalorean roast.', ''],
      ['Prawns Ghee Roast', 570, 0, 'Fiery Mangalorean roast.', ''],
      ['Chicken Mumtaaz', 475, 0, 'Minced chicken in brown gravy, medium spicy.', ''],
      ['Kadhai Chicken', 475, 0, 'Mildly spiced brown gravy.', ''],
      ['Chicken Kolhapuri', 475, 0, 'Spicy red gravy.', ''],
      ['Chicken Hyderabadi', 475, 0, 'Mildly spiced green gravy.', ''],
      ['OG Chicken Tikka Masala', 475, 0, 'Tikka in a spicy red gravy.', ''],
      ['Chicken Rara', 475, 0, 'Chicken and keema curry.', ''],
      ['Home Style Chicken', 428, 0, 'Everyday red curry.', ''],
      ['Fish Curry', 480, 0, 'Tangy South Indian style.', ''],
      ['Egg Curry', 400, 0, 'Fried eggs in onion-tomato gravy.', ''],
      ['Cheese Toofani', 475, 1, 'Cheese in a spicy tomato gravy.', ''],
      ['Paneer Tikka Masala', 427, 1, 'Grilled paneer in masala gravy.', 'naan'],
      ['Paneer Kadhai', 427, 1, 'Mild brown gravy.', ''],
      ['Paneer Mumtaaz', 427, 1, 'Mild yellow gravy.', ''],
      ['Dal Tadka', 299, 1, 'Yellow lentils with tempering.', ''],
      ['Dal Fry', 279, 1, 'Comforting yellow dal.', '']]],
    'breads-indian': ['Indian breads', 'food', [
      ['Tandoori Roti', 38, 1, '', ''], ['Butter Tandoori Roti', 48, 1, '', ''], ['Butter Naan', 95, 1, '', ''], ['Garlic Naan', 105, 1, '', ''],
      ['Cheese Naan', 130, 1, '', ''], ['Cheese Garlic Naan', 140, 1, '', ''], ['Butter Lachha Paratha', 95, 1, '', ''], ['Roomali Roti', 105, 1, '', ''],
      ['Butter Roomali Roti', 115, 1, '', ''], ['Paneer Paratha', 200, 1, '', ''], ['Kulcha', 120, 1, '', '']]],
    'rice': ['Rice & bowls', 'food', [
      ['Mutton Biryani with Salan', 570, 0, 'Layered basmati and tender mutton.', ''],
      ['Chicken Biryani with Salan', 475, 0, 'Layered basmati and marinated chicken.', ''],
      ['Spicy Chicken Ramen Bowl', 523, 0, 'Broth, springy noodles and greens.', 'noodles'],
      ['Tibetan Chicken Thukpa Bowl', 523, 0, 'A warm noodle soup.', ''],
      ['Mexican Chicken Bowl', 570, 0, 'Grilled chicken over Mexican rice.', ''],
      ['Lebanese Chicken Bowl', 570, 0, 'Roast chicken with falafel tikki.', ''],
      ['Mushroom Chicken Stroganoff', 570, 0, 'Mildly creamy chicken and mushroom.', ''],
      ['Steam Rice with Home Style Chicken', 475, 0, 'Home-style curry and rice.', ''],
      ['Butter Pepper Rice with Gravy', 570, 2, 'Indo-Chinese tangy gravy.', ''],
      ['Hong Kong Pot Rice Bowl', 570, 2, 'Thai-flavoured rice, sweet and spicy sauce.', ''],
      ['Basil Pesto Bowl with Gravy', 570, 2, 'Creamy pesto gravy.', ''],
      ['Fried Rice with Gravy', 475, 2, 'Wok rice with a gravy.', ''],
      ['Singapuri Rice with Gravy', 450, 2, 'Mildly spiced yellow rice.', ''],
      ['Schezwan Fried Rice', 400, 2, 'Hot and spicy.', ''],
      ['Fried Rice', 380, 2, 'Wok-tossed with vegetables.', ''],
      ['Jeera Rice', 285, 1, 'Cumin and ghee.', ''], ['Steam Rice', 249, 1, '', '']]],
    'pan-asian': ['Oriental & Pan Asian', 'food', [
      ['Chicken Lollipop', 428, 0, 'Crispy wings with Schezwan.', 'lollipop'],
      ['Drums of Heaven', 428, 0, 'Crispy, saucy chicken drums.', ''],
      ['Kung Pao Chicken', 428, 0, 'The classic stir-fry.', ''],
      ['Dragon Chicken', 428, 0, 'Crispy Indo-Chinese heat.', ''],
      ['Chicken 65', 428, 0, 'South Indian spice, crisp fried.', ''],
      ['Five Spice OG Chicken', 428, 0, 'Chinese five-spice warmth.', ''],
      ['Chicken Cheese Stick Rolls', 428, 0, 'Crisp spiced chicken and cheese.', ''],
      ['Schezwan Chicken Dumpling', 428, 0, 'Steamed and tossed in Schezwan.', ''],
      ['Chilly Prawns', 550, 0, 'Spicy, tangy and garlicky.', ''],
      ['Schezwan Fish', 428, 0, 'Crisp fish, fiery sauce.', ''],
      ['Chilly Garlic Fish', 428, 0, 'Crisp fish, garlic sauce.', ''],
      ['Mushroom Chilli', 410, 1, 'Button mushrooms, chilli garlic.', ''],
      ['Paneer Chilly', 399, 1, 'Crisp paneer in red chilli sauce.', ''],
      ['Chilli Garlic Noodles', 380, 2, 'Tossed with garlic and spice.', ''],
      ['Hakka Noodles', 332, 2, 'Stir-fried with vegetables.', '']]],
    'continental': ['Continental starters', 'food', [
      ['Chicken Tacos', 475, 0, 'Crisp shells with chicken keema.', 'tacos'],
      ['Loaded Chicken Nachos with Salsa', 522, 0, 'Piled high.', ''],
      ['Grilled Chicken with Espagnole Sauce', 617, 0, 'Thigh with mash and vegetables.', ''],
      ['Grilled Fish with Lemon Butter Sauce', 617, 0, 'Basa with lemon, butter, garlic.', ''],
      ['Butter Garlic Prawns', 523, 0, 'Sautéed in golden butter.', ''],
      ['Chicken Shredded Tostadas', 475, 0, 'Crisp base, shredded chicken.', ''],
      ['Jalapeno Chicken Cheese Popper', 475, 0, 'Stuffed jalapeños.', ''],
      ['Chicken Popcorn', 428, 0, 'Bite-sized and crisp.', ''],
      ['Nachos', 427, 1, 'Cheese and sauces.', ''], ['Tacos', 380, 1, 'Vegetables and cheese.', ''],
      ['French Fries Peri Peri', 332, 1, '', ''], ['French Fries Salted', 285, 1, '', '']]],
    'pizza': ['Pizza', 'food', [
      ['Margherita', 760, 1, 'Pomodoro, mozzarella, basil.', ''],
      ['Indiana Tikka Pizza', 760, 2, 'Pomodoro, jalapeño, onion, capsicum.', ''],
      ['Fiery Inferno Pizza', 760, 2, 'Pomodoro, red paprika, chillies.', ''],
      ['Basilico Pesto', 760, 1, 'Pesto, exotic vegetables, mozzarella.', ''],
      ['Exotic Garden', 760, 1, 'Broccoli, baby corn, zucchini.', ''],
      ['Veggie Harvest Pizza', 760, 1, 'Onion, peppers, black olive.', '']]],
    'pasta': ['Pasta', 'food', [
      ['Pocket Chicken Ravioli', 617, 0, 'Filled pasta pockets.', ''],
      ['Alfredo Pasta', 522, 2, 'The classic white sauce.', ''],
      ['Arrabiata Pasta', 522, 2, 'Fiery tomato.', ''],
      ['Pesto Pasta', 522, 2, 'Green and fragrant.', ''],
      ['Salsa Rosa', 522, 2, 'Pink sauce.', ''],
      ['Olive Herbs Pasta', 570, 2, 'Olive oil and fresh herbs.', '']]],
    'soups': ['Soups', 'food', [
      ['Creamy Prawns Soup', 427, 0, 'Prawns and cheese, rich.', ''],
      ['Chicken Wonton Soup', 333, 0, 'Chicken dumplings in broth.', ''],
      ['Chicken Shorba', 333, 0, 'Light and aromatic.', ''],
      ['Burnt Garlic Soup', 300, 2, 'Bold, smoky garlic.', ''],
      ['Manchow Soup', 285, 2, 'Spicy, with crisp noodles.', ''],
      ['French Onion Soup', 333, 2, 'Deep and slow.', ''],
      ['Spinach Corn Soup', 333, 2, 'Creamy and mild.', ''],
      ['Lemon Coriander Soup', 333, 2, 'Clear and bright.', '']]],
    'salads': ['Salads', 'food', [
      ['Chicken Burrata Salad', 522, 0, 'Grilled chicken and burrata.', ''],
      ['Mexican Chicken Salad', 475, 0, 'Spiced grilled chicken.', ''],
      ['Tandoori Chicken Salad', 475, 0, 'Smoky and spiced.', ''],
      ['Veg Burrata Toss Salad', 427, 1, 'Soft burrata, tossed.', ''],
      ['Sauté Paneer Salad', 380, 1, 'Protein-rich paneer.', ''],
      ['Mexican Salad', 380, 1, 'Crunchy and spicy.', '']]],
    'toasts': ['Breads & toasts', 'food', [
      ['Fajita Chicken Quesadilla', 428, 0, 'Chicken and spinach.', ''],
      ['Chicken Tikka Toast', 428, 0, 'Tikka on crisp toast.', ''],
      ['Roasted Chicken Bagel', 428, 0, 'On a soft bagel.', ''],
      ['Chicken Cream Cheese Bagel', 475, 0, 'Creamy chicken sauce.', ''],
      ['Hummus Chicken Crostini', 475, 0, 'Hummus on toast.', ''],
      ['Chicken Keema Garlic Bread', 475, 0, 'Hand-stretched.', ''],
      ['Stuffed Chicken Calzone', 475, 0, 'Chicken and cheese inside.', ''],
      ['Avocado Poached Egg Toast', 475, 0, 'Avocado and egg.', ''],
      ['Avocado Toast', 427, 1, 'Mashed avocado on toast.', ''],
      ['Hand Stretch Garlic Bread', 428, 1, 'Slow-roasted garlic.', ''],
      ['Veggie Fiesta', 475, 1, 'Garlic bread with vegetables.', '']]],
    'desserts': ['Desserts', 'food', [
      ['Classic Tiramisu', 380, 1, 'Coffee-soaked layers.', ''],
      ['Shahi Tukra', 380, 1, 'Golden bread in saffron-cardamom.', ''],
      ['Gulab Jamun with Rabdi', 380, 1, 'Soft jamuns and rabdi.', '']]],
    'sides': ['Sides, dips & drinks', 'food', [
      ['Masala Chaas', 95, 1, '', ''], ['Masala Papad', 95, 1, '', ''], ['Roasted Papad', 48, 1, '', ''], ['Veg Raita', 115, 1, '', ''],
      ['Tadka Dahi', 115, 1, '', ''], ['Butter Pav', 48, 1, '', ''], ['Chimi Churi', 80, 1, 'Herb sauce.', ''], ['Olive Tapenade', 80, 1, '', ''],
      ['Jalapeno Dip', 80, 1, '', ''], ['Red Paprika Dip', 80, 1, '', ''], ['Extra Cheese', 50, 1, '', ''],
      ['Water', 30, 1, '', ''], ['Coke', 95, 1, '', ''], ['Diet Coke', 95, 1, '', ''], ['Thums Up', 95, 1, '', ''], ['Sprite', 95, 1, '', ''], ['Fanta', 95, 1, '', ''], ['Red Bull', 190, 1, '', '']]]
  };

  const CATS = [], ITEMS = [];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  Object.keys(RAW).forEach(k => {
    const [label, group, list] = RAW[k]; CATS.push({ id: k, label, group });
    list.forEach(([name, price, veg, desc, img]) => ITEMS.push({ id: slug(name), name, price, veg, desc, img, cat: k }));
  });
  const BEST = ['mutton-chaap-masala', 'champaran-mutton', 'chicken-biryani-with-salan', 'chicken-malai-tikka', 'cappuccino', 'vietnamese-iced-coffee', 'spiced-jamun', 'chicken-lollipop'];
  /* real add-ons from the menu's own "Others" list */
  const ADDONS = { pizza: ['extra-cheese', 'chimi-churi', 'jalapeno-dip', 'red-paprika-dip'], pasta: ['extra-cheese', 'olive-tapenade', 'jalapeno-dip'], continental: ['extra-cheese', 'chimi-churi', 'jalapeno-dip'], toasts: ['extra-cheese', 'olive-tapenade'], 'indian-starters': ['butter-pav', 'masala-papad'], tandoor: ['chimi-churi', 'masala-chaas'], mains: ['butter-naan', 'garlic-naan', 'jeera-rice'], rice: ['veg-raita', 'masala-chaas'] };

  const COFFEES = [
    { id: 'espresso', kind: 'demi', layers: [['#3a1a0a', .62]], crema: '#b9743a', note: 'Short. Dense. No hurry.', body: 5, sweet: 1, cold: 0 },
    { id: 'americano', kind: 'cup', layers: [['#2b1206', .78]], crema: '#8f5527', note: 'The long, honest cup.', body: 3, sweet: 1, cold: 0 },
    { id: 'cappuccino', kind: 'cup', layers: [['#8a5430', .86]], crema: '#c98e55', art: 1, note: 'Foam, espresso and a leaf on top.', body: 3, sweet: 2, cold: 0 },
    { id: 'iced-americano', kind: 'glass', layers: [['#2a1005', .62], ['#4a210b', .18]], ice: 5, note: 'Sharp and bright over ice.', body: 2, sweet: 1, cold: 1 },
    { id: 'classic-cold-coffee', kind: 'glass', layers: [['#8d5428', .45], ['#b07342', .34], ['#efdcbc', .08]], ice: 2, note: 'Cold, creamy and easy. The evening one.', body: 3, sweet: 4, cold: 1 },
    { id: 'vietnamese-iced-coffee', kind: 'glass', layers: [['#eed7a8', .22], ['#8a4a1d', .12], ['#2a1005', .46]], ice: 4, note: 'Sweet milk below, dark coffee above. Stir.', body: 5, sweet: 5, cold: 1 },
    { id: 'irish-frappe', kind: 'glass', layers: [['#6d3a19', .3], ['#b27a49', .28], ['#8a5028', .18]], whip: 1, note: 'Blended, topped and drizzled.', body: 3, sweet: 4, cold: 1 },
    { id: 'coffee-chocolate-shake', kind: 'glass', layers: [['#3a160a', .3], ['#6b341b', .28], ['#2f1108', .2]], whip: 1, note: 'Dessert you can sip.', body: 4, sweet: 5, cold: 1 }
  ];

  const ZONES = [
    { id: 'courtyard', name: 'Glass-roof courtyard', photo: 'courtyard', blurb: 'Chandelier above, floral floor below.' },
    { id: 'jharokha', name: 'Jharokha corner', photo: 'jharokha', blurb: 'Mirrors, niches and mustard chairs.' },
    { id: 'murals', name: 'Mural room', photo: 'murals', blurb: 'One long table under the painted panels.' },
    { id: 'hall', name: 'Glass-wall hall', photo: 'hall', blurb: 'Daylight, wood and green.' },
    { id: 'view', name: 'Table with a view', photo: 'view', blurb: '“The seat everyone asks for.”' },
    { id: 'private', name: 'Private dining room', photo: 'private', blurb: 'Six carved chairs under a glowing ceiling.' }
  ];
  /* SAMPLE floor plan: table numbers and seat counts need the restaurant's confirmation */
  const TABLES = [
    ['C1', 'courtyard', 2, 70, 70], ['C2', 'courtyard', 2, 150, 70], ['C3', 'courtyard', 4, 70, 160], ['C4', 'courtyard', 4, 150, 160],
    ['J1', 'jharokha', 6, 285, 70], ['J2', 'jharokha', 4, 285, 165],
    ['M1', 'murals', 8, 430, 72],
    ['H1', 'hall', 4, 400, 175], ['H2', 'hall', 4, 485, 175], ['H3', 'hall', 2, 560, 175], ['H4', 'hall', 6, 560, 80],
    ['V1', 'view', 2, 80, 285], ['V2', 'view', 2, 160, 285], ['V3', 'view', 2, 240, 285], ['V4', 'view', 2, 320, 285],
    ['P1', 'private', 6, 500, 285]
  ].map(([id, zone, seats, x, y]) => ({ id, zone, seats, x, y }));

  const OCCASIONS = [
    { id: 'birthday', name: 'Birthday', line: 'Cake, candles, and the whole table singing.', photo: 'table' },
    { id: 'anniversary', name: 'Anniversary', line: 'Petals on the table, two chairs, no rush.', photo: 'petals' },
    { id: 'proposal', name: 'Proposal', line: 'Under the lights, with a view.', photo: 'terrace' },
    { id: 'kitty', name: 'Kitty party', line: 'A long afternoon and a longer table.', photo: 'murals' },
    { id: 'family', name: 'Family get-together', line: 'Three generations, one handi.', photo: 'private' },
    { id: 'corporate', name: 'Corporate lunch or dinner', line: 'A room to talk, food that travels the table.', photo: 'hall' },
    { id: 'shower', name: 'Baby shower', line: 'Soft light and sweet things.', photo: 'courtyard' },
    { id: 'festive', name: 'Festive night', line: 'Festive menus and late tables.', photo: 'mehfil' }
  ];
  const EXTRAS = [['cake', 'Celebration cake'], ['petals', 'Rose-petal table'], ['balloons', 'Balloon and backdrop corner'], ['candles', 'Candle setting'], ['photo', 'Photographer'], ['music', 'Live music for the mehfil'], ['menu', 'Set menu for the table'], ['mocktail', 'Welcome mocktails']];
  const PACKAGES = [
    { id: 'diya', name: 'Diya', for: '2 guests', items: ['Candle setting', 'Rose petals', 'One dessert plate'], extras: ['candles', 'petals'] },
    { id: 'mehfil', name: 'Mehfil', for: '6 to 12 guests', items: ['Reserved room or long table', 'Welcome mocktails', 'Celebration cake', 'Backdrop corner'], extras: ['mocktail', 'cake', 'balloons'], hero: 1 },
    { id: 'darbar', name: 'Darbar', for: '13 guests and more', items: ['Set menu', 'Décor and backdrop', 'Photographer', 'Live music'], extras: ['menu', 'balloons', 'photo', 'music'] }
  ];
  return { INFO, CATS, ITEMS, BEST, ADDONS, COFFEES, ZONES, TABLES, OCCASIONS, EXTRAS, PACKAGES };
})();
