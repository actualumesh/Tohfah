// ==================== API Configuration ====================
const API_BASE_URL = 'http://localhost:5000/api';

// ==================== Language Configuration ====================
const languages = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English'
  },
  kn: {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ'
  },
  hi: {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी'
  }
};

// Translations object
const translations = {
  en: {
    // Navigation
    nav_home: 'Home',
    nav_gifts: 'Gifts',
    nav_occasions: 'Occasions',
    nav_orders: 'My Orders',
    nav_profile: 'Profile',
    nav_login: 'Login',
    nav_logout: 'Logout',
    
    // Hero Section
    hero_tagline: 'Premium Gifting for Every Occasion',
    hero_heading: 'Send Love, Wrapped Beautifully',
    hero_subtext: 'Curated gifts for every celebration. From Diwali to birthdays, surprise your loved ones across India with thoughtfully chosen presents.',
    hero_explore: 'Explore Gifts',
    hero_shop_occasion: 'Shop by Occasion',
    
    // Categories
    category_title: 'Shop by Category',
    category_flowers: 'Flowers',
    category_flowers_sub: 'Fresh bouquets',
    category_sweets: 'Sweets & Chocolates',
    category_sweets_sub: 'Delicious treats',
    category_electronics: 'Electronics',
    category_electronics_sub: 'Gadgets & tech',
    category_personalized: 'Personalized',
    category_personalized_sub: 'Custom gifts',
    
    // Occasions Section
    occasions_title: 'Celebrate Every Moment',
    occasions_subtitle: 'Find the perfect gift for every Indian festival and celebration',
    occasion_diwali: 'Diwali',
    occasion_holi: 'Holi',
    occasion_rakhi: 'Raksha Bandhan',
    occasion_birthday: 'Birthday',
    occasion_anniversary: 'Anniversary',
    occasion_eid: 'Eid',
    occasion_christmas: 'Christmas',
    occasion_wedding: 'Wedding',
    occasion_baby: 'New Baby',
    occasion_valentines: "Valentine's Day",
    occasion_navratri: 'Navratri',
    occasion_ganesh: 'Ganesh Chaturthi',
    
    // Why Choose Us
    why_title: 'Why Choose Tohfah?',
    why_delivery: 'Pan-India Delivery',
    why_delivery_sub: 'Deliver to all 28 states and 8 UTs',
    why_same_day: 'Same Day Delivery',
    why_same_day_sub: 'Express delivery in major cities',
    why_secure: 'Secure Payments',
    why_secure_sub: 'UPI, Cards & Cash on Delivery',
    why_personal: 'Personal Touch',
    why_personal_sub: 'Add custom messages & cards',
    
    // Gifts Page
    gifts_title: 'Find the Perfect Gift',
    gifts_smart_finder: '🎯 Smart Gift Finder',
    gifts_all_occasions: 'All Occasions',
    gifts_all: 'All',
    gifts_for_him: 'For Him',
    gifts_for_her: 'For Her',
    gifts_unisex: 'Unisex',
    gifts_all_ages: 'All Ages',
    gifts_kids: 'Kids (0-12)',
    gifts_teens: 'Teens (13-19)',
    gifts_adults: 'Adults (20-50)',
    gifts_seniors: 'Seniors (50+)',
    gifts_all_prices: 'All Prices',
    gifts_under_500: 'Under ₹500',
    gifts_500_2000: '₹500 - ₹2000',
    gifts_2000_5000: '₹2000 - ₹5000',
    gifts_above_5000: 'Above ₹5000',
    
    // Categories Chips
    chip_all: 'All',
    chip_flowers: '💐 Flowers',
    chip_sweets: '🍫 Sweets',
    chip_cakes: '🎂 Cakes',
    chip_electronics: '📱 Electronics',
    chip_fashion: '👗 Fashion',
    chip_personalized: '✨ Personalized',
    chip_hampers: '🎁 Hampers',
    
    // No products
    no_gifts: 'No gifts found matching your criteria',
    
    // Cart
    cart_title: 'Your Cart',
    cart_empty: 'Your cart is empty',
    cart_total: 'Total',
    cart_checkout: 'Proceed to Checkout',
    cart_add: 'Add',
    cart_remove: 'Remove',
    
    // Checkout
    checkout_title: 'Complete Your Order',
    checkout_recipient: '📍 Recipient Details',
    checkout_full_name: 'Full Name',
    checkout_phone: 'Phone Number',
    checkout_address: 'Address',
    checkout_city: 'City',
    checkout_state: 'State',
    checkout_pincode: 'Pincode',
    checkout_continue: 'Continue →',
    checkout_back: '← Back',
    checkout_sender: '💌 Sender Details & Gift Message',
    checkout_your_name: 'Your Name',
    checkout_email: 'Email',
    checkout_occasion: 'Occasion',
    checkout_message: 'Gift Message',
    checkout_payment: '💳 Payment Method',
    checkout_order_summary: 'Order Summary',
    checkout_place_order: 'Place Order',
    checkout_processing: 'Processing...',
    
    // Payment Options
    payment_upi: 'UPI',
    payment_upi_sub: 'GPay, PhonePe, Paytm, BHIM',
    payment_card: 'Credit / Debit Card',
    payment_card_sub: 'Visa, Mastercard, RuPay',
    payment_cod: 'Cash on Delivery',
    payment_cod_sub: 'Pay when you receive',
    
    // Success
    success_title: 'Order Placed!',
    success_message: 'Your gift is on its way to spreading joy.',
    success_order_id: 'Order ID:',
    success_continue: 'Continue Shopping',
    
    // Orders Page
    orders_title: 'My Orders',
    orders_no: 'No orders yet',
    orders_no_message: 'Start spreading joy by sending beautiful gifts!',
    orders_browse: 'Browse Gifts',
    orders_items: '📦 Items',
    orders_delivery: '📍 Delivery To',
    orders_payment: '💳 Payment',
    orders_total: '💰 Total',
    orders_mark_delivered: 'Mark as Delivered',
    
    // Profile Page
    profile_title: 'My Profile',
    profile_upload: 'Upload Display Picture',
    profile_remove: 'Remove picture',
    profile_best: 'Best results: square image, up to 2MB.',
    profile_name: 'Full Name',
    profile_email: 'Email',
    profile_phone: 'Phone',
    profile_password: 'New Password (Optional)',
    profile_password_placeholder: 'Leave blank to keep current',
    profile_save: 'Save Changes',
    
    // Footer
    footer_quick: 'Quick Links',
    footer_support: 'Support',
    footer_payment: 'Payment Partners',
    footer_copyright: '© 2026 Tohfah. Made with 💜 in India',
    footer_call: '1800-123-4567',
    footer_email: 'support@tohfah.in',
    footer_hours: '9 AM - 9 PM IST',
    
    // Messages
    msg_login_orders: 'Please login to view your orders',
    msg_login_checkout: 'Please login before checkout',
    msg_login_profile: 'Please login to view profile',
    msg_session_expired: 'Session expired. Please login again.',
    msg_fill_required: 'Please fill all required fields',
    msg_valid_phone: 'Please enter a valid 10-digit phone number',
    msg_valid_pincode: 'Please enter a valid 6-digit pincode',
    msg_valid_email: 'Please enter a valid email address',
    msg_select_payment: 'Please select a payment method',
    msg_order_limit: 'Order limit reached. Please contact support.',
    msg_order_success: 'Order placed successfully',
    msg_order_failed: 'Failed to place order. Please try again.',
    msg_profile_updated: 'Profile updated successfully',
    msg_profile_failed: 'Failed to save profile',
    msg_logged_out: 'Logged out successfully',
    msg_logged_out_local: 'Logged out locally',
  },
  kn: {
    // Navigation
    nav_home: 'ಮುಖಪುಟ',
    nav_gifts: 'ಉಡುಗೊರೆಗಳು',
    nav_occasions: 'ಸಂದರ್ಭಗಳು',
    nav_orders: 'ನನ್ನ ಆದೇಶಗಳು',
    nav_profile: 'ಪ್ರೊಫೈಲ್',
    nav_login: 'ಲಾಗಿನ್',
    nav_logout: 'ಲಾಗ್‌ಔಟ್',
    
    // Hero Section
    hero_tagline: 'ಪ್ರತಿ ಸಂದರ್ಭಕ್ಕೂ ಪ್ರೀಮಿಯಂ ಉಡುಗೊರೆ',
    hero_heading: 'ಪ್ರೀತಿಯನ್ನು ಕಳುಹಿಸಿ, ಸುಂದರವಾಗಿ ಸುತ್ತಿರಿ',
    hero_subtext: 'ಪ್ರತಿ ಆಚರಣೆಗೂ ಆಯ್ದ ಉಡುಗೊರೆಗಳು. ದಿವಾಲಿ ಹಾಗೂ ಹುಟ್ಟುಹಬ್ಬಗಳಿಂದ ಹಿಡಿದು, ಭಾರತದಾದ್ಯಂತ ನಿಮ್ಮ ಪ್ರಿಯರನ್ನು ಆಲೋಚಿಸಿ ಆರಿಸಿದ ಉಡುಗೊರೆಗಳಿಂದ ಆಶ್ಚರ್ಯಗೊಳಿಸಿ.',
    hero_explore: 'ಉಡುಗೊರೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
    hero_shop_occasion: 'ಸಂದರ್ಭದ ಪ್ರಕಾರ ಖರೀದಿಸಿ',
    
    // Categories
    category_title: 'ವರ್ಗದ ಪ್ರಕಾರ ಖರೀದಿಸಿ',
    category_flowers: 'ಹೂವುಗಳು',
    category_flowers_sub: 'ತಾಜಾ ಹೂಮಾಲೆಗಳು',
    category_sweets: 'ಸಿಹಿ ಮತ್ತು ಚಾಕಲೇಟ್‌ಗಳು',
    category_sweets_sub: 'ರುಚಿಕರವಾದ ತಿನಿಸುಗಳು',
    category_electronics: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್',
    category_electronics_sub: 'ಗ್ಯಾಜೆಟ್‌ಗಳು ಮತ್ತು ತಂತ್ರಜ್ಞಾನ',
    category_personalized: 'ವೈಯಕ್ತೀಕರಿಸಿದ',
    category_personalized_sub: 'ಕಸ್ಟಮ್ ಉಡುಗೊರೆಗಳು',
    
    // Occasions Section
    occasions_title: 'ಪ್ರತಿ ಕ್ಷಣವನ್ನು ಆಚರಿಸಿ',
    occasions_subtitle: 'ಪ್ರತಿ ಭಾರತೀಯ ಹಬ್ಬ ಮತ್ತು ಆಚರಣೆಗೆ ಸರಿಯಾದ ಉಡುಗೊರೆಯನ್ನು ಹುಡುಕಿ',
    occasion_diwali: 'ದಿವಾಲಿ',
    occasion_holi: 'ಹೋಳಿ',
    occasion_rakhi: 'ರಕ್ಷಾ ಬಂಧನ',
    occasion_birthday: 'ಹುಟ್ಟುಹಬ್ಬ',
    occasion_anniversary: 'ವಾರ್ಷಿಕೋತ್ಸವ',
    occasion_eid: 'ಈದ್',
    occasion_christಮಸ್: 'ಕ್ರಿಸ್ಮಸ್',
    occasion_wedding: 'ಮದುವೆ',
    occasion_baby: 'ಹೊಸ ಮಗು',
    occasion_valentines: 'ವ್ಯಾಲೆಂಟೈನ್ಸ್ ಡೇ',
    occasion_navratri: 'ನವರಾತ್ರಿ',
    occasion_ganesh: 'ಗಣೇಶ ಚತುರ್ಥಿ',
    
    // Why Choose Us
    why_title: 'ಏಕೆ ಟೊಹ್ಫಾವನ್ನು ಆರಿಸಬೇಕು?',
    why_delivery: 'ಪ್ಯಾನ್-ಇಂಡಿಯಾ ಡೆಲಿವರಿ',
    why_delivery_sub: 'ಎಲ್ಲಾ 28 ರಾಜ್ಯಗಳಿಗೆ ಮತ್ತು 8 ಕೇಂದ್ರಾಧಿಕಾರಿ ಪ್ರದೇಶಗಳಿಗೆ ತಲುಪಿಸಿ',
    why_same_day: 'ಅದೇ ದಿನ ಡೆಲಿವರಿ',
    why_same_day_sub: 'ಪ್ರಮುಖ ನಗರಗಳಲ್ಲಿ ತ್ವರಿತ ಡೆಲಿವರಿ',
    why_secure: 'ಸುರಕ್ಷಿತ ಪಾವತಿಗಳು',
    why_secure_sub: 'UPI, ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ಡೆಲಿವರಿಯಲ್ಲಿ ಹಣ ಪಾವತಿ',
    why_personal: 'ವೈಯಕ್ತಿಕ ಸ್ಪರ್ಶ',
    why_personal_sub: 'ಕಸ್ಟಮ್ ಸಂದೇಶಗಳು ಮತ್ತು ಕಾರ್ಡ್‌ಗಳನ್ನು ಸೇರಿಸಿ',
    
    // Gifts Page
    gifts_title: 'ಸರಿಯಾದ ಉಡುಗೊರೆಯನ್ನು ಹುಡುಕಿ',
    gifts_smart_finder: '🎯 ಸ್ಮಾರ್ಟ್ ಗಿಫ್ಟ್ ಫೈಂಡರ್',
    gifts_all_occasions: 'ಎಲ್ಲಾ ಸಂದರ್ಭಗಳು',
    gifts_all: 'ಎಲ್ಲಾ',
    gifts_for_him: 'ಅವನಿಗಾಗಿ',
    gifts_for_her: 'ಅವಳಿಗಾಗಿ',
    gifts_unisex: 'ಸಾರ್ವತ್ರಿಕ',
    gifts_all_ages: 'ಎಲ್ಲಾ ವಯಸ್ಸುಗಳು',
    gifts_kids: 'ಮಕ್ಕಳು (0-12)',
    gifts_teens: 'ಹದಿಹರೆಯದವರು (13-19)',
    gifts_adults: 'ವಯಸ್ಕರು (20-50)',
    gifts_seniors: 'ಹಿರಿಯರು (50+)',
    gifts_all_prices: 'ಎಲ್ಲಾ ಬೆಲೆಗಳು',
    gifts_under_500: '₹500 ಕೆಳಗೆ',
    gifts_500_2000: '₹500 - ₹2000',
    gifts_2000_5000: '₹2000 - ₹5000',
    gifts_above_5000: '₹5000 ಮೇಲೆ',
    
    // Categories Chips
    chip_all: 'ಎಲ್ಲಾ',
    chip_flowers: '💐 ಹೂವುಗಳು',
    chip_sweets: '🍫 ಸಿಹಿ',
    chip_cakes: '🎂 ಕೇಕ್‌ಗಳು',
    chip_electronics: '📱 ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್',
    chip_fashion: '👗 ಫ್ಯಾಷನ್',
    chip_personalized: '✨ ವೈಯಕ್ತೀಕರಿಸಿದ',
    chip_hampers: '🎁 ಹ್ಯಾಂಪರ್‌ಗಳು',
    
    // No products
    no_gifts: 'ನಿಮ್ಮ ಮಾನದಂಡಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಉಡುಗೊರೆಗಳಿಲ್ಲ',
    
    // Cart
    cart_title: 'ನಿಮ್ಮ ಕಾರ್ಟ್',
    cart_empty: 'ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ',
    cart_total: 'ಒಟ್ಟು',
    cart_checkout: 'ಚೆಕ್‌ಔಟ್‌ಗೆ ಮುಂದುವರಿಸಿ',
    cart_add: 'ಸೇರಿಸಿ',
    cart_remove: 'ತೆಗೆದುಹಾಕಿ',
    
    // Checkout
    checkout_title: 'ನಿಮ್ಮ ಆದೇಶವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ',
    checkout_recipient: '📍 ಸ್ವೀಕರಿಸುವವರ ವಿವರಗಳು',
    checkout_full_name: 'ಪೂರ್ಣ ಹೆಸರು',
    checkout_phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    checkout_address: 'ವಿಳಾಸ',
    checkout_city: 'ನಗರ',
    checkout_state: 'ರಾಜ್ಯ',
    checkout_pincode: 'ಪಿನ್‌ಕೋಡ್',
    checkout_continue: 'ಮುಂದುವರಿಸಿ →',
    checkout_back: '← ಹಿಂದೆ',
    checkout_sender: '💌 ಕಳುಹಿಸುವವರ ವಿವರಗಳು ಮತ್ತು ಉಡುಗೊರೆ ಸಂದೇಶ',
    checkout_your_name: 'ನಿಮ್ಮ ಹೆಸರು',
    checkout_email: 'ಇಮೇಲ್',
    checkout_occasion: 'ಸಂದರ್ಭ',
    checkout_message: 'ಉಡುಗೊರೆ ಸಂದೇಶ',
    checkout_payment: '💳 ಪಾವತಿ ವಿಧಾನ',
    checkout_order_summary: 'ಆದೇಶ ಸಾರಾಂಶ',
    checkout_place_order: 'ಆದೇಶವನ್ನು ಮಾಡಿ',
    checkout_processing: 'ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ...',
    
    // Payment Options
    payment_upi: 'UPI',
    payment_upi_sub: 'GPay, PhonePe, Paytm, BHIM',
    payment_card: 'ಕ್ರೆಡಿಟ್ / ಡೆಬಿಟ್ ಕಾರ್ಡ್',
    payment_card_sub: 'Visa, Mastercard, RuPay',
    payment_cod: 'ಡೆಲಿವರಿಯಲ್ಲಿ ಹಣ ಪಾವತಿ',
    payment_cod_sub: 'ಸ್ವೀಕರಿಸುವಾಗ ಪಾವತಿಸಿ',
    
    // Success
    success_title: 'ಆದೇಶವನ್ನು ಮಾಡಲಾಗಿದೆ!',
    success_message: 'ನಿಮ್ಮ ಉಡುಗೊರೆ ಸಂತೋಷವನ್ನು ತಲುಪಿಸಲು ಹೊರಟಿದೆ.',
    success_order_id: 'ಆದೇಶ ID:',
    success_continue: 'ಖರೀದಿಯನ್ನು ಮುಂದುವರಿಸಿ',
    
    // Orders Page
    orders_title: 'ನನ್ನ ಆದೇಶಗಳು',
    orders_no: 'ಇನ್ನೂ ಆದೇಶಗಳಿಲ್ಲ',
    orders_no_message: 'ಸುಂದರವಾದ ಉಡುಗೊರೆಗಳನ್ನು ಕಳುಹಿಸುವ ಮೂಲಕ ಸಂತೋಷವನ್ನು ಹರಡಲು ಪ್ರಾರಂಭಿಸಿ!',
    orders_browse: 'ಉಡುಗೊರೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    orders_items: '📦 ವಸ್ತುಗಳು',
    orders_delivery: '📍 ತಲುಪಿಸಬೇಕಾದ ಸ್ಥಳ',
    orders_payment: '💳 ಪಾವತಿ',
    orders_total: '💰 ಒಟ್ಟು',
    orders_mark_delivered: 'ತಲುಪಿಸಿದೆಯಾಗಿ ಗುರುತಿಸಿ',
    
    // Profile Page
    profile_title: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    profile_upload: 'ಡಿಸ್‌ಪ್ಲೇ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    profile_remove: 'ಚಿತ್ರವನ್ನು ತೆಗೆದುಹಾಕಿ',
    profile_best: 'ಉತ್ತಮ ಫಲಿತಾಂಶಗಳು: ಚತುರಸ್ರ ಚಿತ್ರ, 2MB ವರೆಗೆ.',
    profile_name: 'ಪೂರ್ಣ ಹೆಸರು',
    profile_email: 'ಇಮೇಲ್',
    profile_phone: 'ಫೋನ್',
    profile_password: 'ಹೊಸ ಗುಪ್ತಪದ (ಐಚ್ಛಿಕ)',
    profile_password_placeholder: 'ಪ್ರಸಕ್ತವಾದದ್ದನ್ನು ಇರಿಸಲು ಖಾಲಿ ಬಿಡಿ',
    profile_save: 'ದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    
    // Footer
    footer_quick: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
    footer_support: 'ಬೆಂಬಲ',
    footer_payment: 'ಪಾವತಿ ಪಾಲುದಾರರು',
    footer_copyright: '© 2026 ಟೊಹ್ಫಾ. ಭಾರತದಲ್ಲಿ 💜 ನಿಂದ ಮಾಡಲಾಗಿದೆ',
    footer_call: '1800-123-4567',
    footer_email: 'support@tohfah.in',
    footer_hours: 'ಬೆಳಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 9 ರವರೆಗೆ IST',
    
    // Messages
    msg_login_orders: 'ನಿಮ್ಮ ಆದೇಶಗಳನ್ನು ವೀಕ್ಷಿಸಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ',
    msg_login_checkout: 'ಚೆಕ್‌ಔಟ್‌ಗೂ ಮುಂಚೆ ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ',
    msg_login_profile: 'ಪ್ರೊಫೈಲ್ ವೀಕ್ಷಿಸಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ',
    msg_session_expired: 'ಅಧಿವೇಶನ ಮುಕ್ತಾಯಗೊಂಡಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.',
    msg_fill_required: 'ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಅಗತ್ಯ ಹೆಡರ್‌ಗಳನ್ನು ತುಂರಿಸಿ',
    msg_valid_phone: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
    msg_valid_pincode: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ 6 ಅಂಕಿಯ ಪಿನ್‌ಕೋಡ್‌ಅನ್ನು ನಮೂದಿಸಿ',
    msg_valid_email: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ',
    msg_select_payment: 'ದಯವಿಟ್ಟು ಪಾವತಿ ವಿಧಾನವನ್ನು ಆರಿಸಿ',
    msg_order_limit: 'ಆದೇಶ ಮಿತಿಗೊಂಡಿದೆ. ದಯವಿಟ್ಟು ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    msg_order_success: 'ಆದೇಶವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಮಾಡಲಾಗಿದೆ',
    msg_order_failed: 'ಆದೇಶವನ್ನು ಮಾಡಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತೆ ಮಾಡಿ.',
    msg_profile_updated: 'ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ',
    msg_profile_failed: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
    msg_logged_out: 'ಯಶಸ್ವಿಯಾಗಿ ಲಾಗ್‌ಔಟ್ ಮಾಡಲಾಗಿದೆ',
    msg_logged_out_local: 'ಸ್ಥಳೀಯವಾಗಿ ಲಾಗ್‌ಔಟ್ ಮಾಡಲಾಗಿದೆ',
  },
  hi: {
    // Navigation
    nav_home: 'होम',
    nav_gifts: 'उपहार',
    nav_occasions: 'अवसर',
    nav_orders: 'मेरे ऑर्डर',
    nav_profile: 'प्रोफाइल',
    nav_login: 'लॉगिन',
    nav_logout: 'लॉगआउट',
    
    // Hero Section
    hero_tagline: 'हर अवसर के लिए प्रीमियम उपहार',
    hero_heading: 'प्यार भेजिए, खूबसूरती से लपेटकर',
    hero_subtext: 'हर उत्सव के लिए चुने गए उपहार। दीवाली से जन्मदिन तक, पूरे भारत में अपने प्रियजनों को सोच-समझकर चुने गए उपहारों से आश्चर्यचकित करें।',
    hero_explore: 'उपहार देखें',
    hero_shop_occasion: 'अवसर के अनुसार खरीदें',
    
    // Categories
    category_title: 'श्रेणी के अनुसार खरीदें',
    category_flowers: 'फूल',
    category_flowers_sub: 'ताजा गुलदस्ते',
    category_sweets: 'मिठाई और चॉकलेट',
    category_sweets_sub: 'स्वादिष्ट व्यंजन',
    category_electronics: 'इलेक्ट्रॉनिक्स',
    category_electronics_sub: 'गैजेट्स और तकनीक',
    category_personalized: 'व्यक्तिगत',
    category_personalized_sub: 'कस्टम उपहार',
    
    // Occasions Section
    occasions_title: 'हर पल का जश्न मनाएं',
    occasions_subtitle: 'हर भारतीय त्योहार और उत्सव के लिए परफेक्ट गिफ्ट खोजें',
    occasion_diwali: 'दीवाली',
    occasion_holi: 'होली',
    occasion_rakhi: 'रक्षाबंधन',
    occasion_birthday: 'जन्मदिन',
    occasion_anniversary: 'सालगिरह',
    occasion_eid: 'ईद',
    occasion_christmas: 'क्रिसमस',
    occasion_wedding: 'शादी',
    occasion_baby: 'नया शिशु',
    occasion_valentines: 'वैलेंटाइन डे',
    occasion_navratri: 'नवरात्रि',
    occasion_ganesh: 'गणेश चतुर्थी',
    
    // Why Choose Us
    why_title: 'टोहफा क्यों चुनें?',
    why_delivery: 'पैन-इंडिया डिलीवरी',
    why_delivery_sub: '28 राज्यों और 8 केंद्र शासित प्रदेशों में डिलीवर',
    why_same_day: 'सामान डिलीवरी',
    why_same_day_sub: 'प्रमुख शहरों में एक्सप्रेस डिलीवरी',
    why_secure: 'सुरक्षित भुगतान',
    why_secure_sub: 'UPI, कार्ड और कैश ऑन डिलीवरी',
    why_personal: 'व्यक्तिगत स्पर्श',
    why_personal_sub: 'कस्टम संदेश और कार्ड जोड़ें',
    
    // Gifts Page
    gifts_title: 'परफेक्ट गिफ्ट खोजें',
    gifts_smart_finder: '🎯 स्मार्ट गिफ्ट फाइंडर',
    gifts_all_occasions: 'सभी अवसर',
    gifts_all: 'सभी',
    gifts_for_him: 'उनके लिए',
    gifts_for_her: 'उनके लिए',
    gifts_unisex: 'यूनिसेक्स',
    gifts_all_ages: 'सभी उम्र',
    gifts_kids: 'बच्चे (0-12)',
    gifts_teens: 'किशोर (13-19)',
    gifts_adults: 'वयस्क (20-50)',
    gifts_seniors: 'बुजुर्ग (50+)',
    gifts_all_prices: 'सभी कीमतें',
    gifts_under_500: '₹500 से कम',
    gifts_500_2000: '₹500 - ₹2000',
    gifts_2000_5000: '₹2000 - ₹5000',
    gifts_above_5000: '₹5000 से ऊपर',
    
    // Categories Chips
    chip_all: 'सभी',
    chip_flowers: '💐 फूल',
    chip_sweets: '🍫 मिठाई',
    chip_cakes: '🎂 केक',
    chip_electronics: '📱 इलेक्ट्रॉनिक्स',
    chip_fashion: '👗 फैशन',
    chip_personalized: '✨ व्यक्तिगत',
    chip_hampers: '🎁 हम्पर्स',
    
    // No products
    no_gifts: 'आपके मानदंडों से मेल खाने वाले कोई उपहार नहीं मिले',
    
    // Cart
    cart_title: 'आपकी कार्ट',
    cart_empty: 'आपकी कार्ट खाली है',
    cart_total: 'कुल',
    cart_checkout: 'चेकआउट के लिए आगे बढ़ें',
    cart_add: 'जोड़ें',
    cart_remove: 'हटाएं',
    
    // Checkout
    checkout_title: 'अपना ऑर्डर पूरा करें',
    checkout_recipient: '📍 प्राप्तकर्ता विवरण',
    checkout_full_name: 'पूरा नाम',
    checkout_phone: 'फोन नंबर',
    checkout_address: 'पता',
    checkout_city: 'शहर',
    checkout_state: 'राज्य',
    checkout_pincode: 'पिनकोड',
    checkout_continue: 'जारी रखें →',
    checkout_back: '← वापस',
    checkout_sender: '💌 प्रेषक विवरण और गिफ्ट संदेश',
    checkout_your_name: 'आपका नाम',
    checkout_email: 'ईमेल',
    checkout_occasion: 'अवसर',
    checkout_message: 'गिफ्ट संदेश',
    checkout_payment: '💳 भुगतान विधि',
    checkout_order_summary: 'ऑर्डर सारांश',
    checkout_place_order: 'ऑर्डर करें',
    checkout_processing: 'प्रोसेसिंग...',
    
    // Payment Options
    payment_upi: 'UPI',
    payment_upi_sub: 'GPay, PhonePe, Paytm, BHIM',
    payment_card: 'क्रेडिट / डेबिट कार्ड',
    payment_card_sub: 'Visa, Mastercard, RuPay',
    payment_cod: 'कैश ऑन डिलीवरी',
    payment_cod_sub: 'प्राप्त करते समय भुगतान करें',
    
    // Success
    success_title: 'ऑर्डर हो गया!',
    success_message: 'आपका उपहार खुशी फैलाने के लिए रवाना हो गया है।',
    success_order_id: 'ऑर्डर ID:',
    success_continue: 'खरीदारी जारी रखें',
    
    // Orders Page
    orders_title: 'मेरे ऑर्डर',
    orders_no: 'अभी तक कोई ऑर्डर नहीं',
    orders_no_message: 'सुंदर उपहार भेजकर खुशी फैलाना शुरू करें!',
    orders_browse: 'उपहार देखें',
    orders_items: '📦 आइटम',
    orders_delivery: '📍 डिलीवर करें',
    orders_payment: '💳 भुगतान',
    orders_total: '💰 कुल',
    orders_mark_delivered: 'डिलीवर हुआ चिह्नित करें',
    
    // Profile Page
    profile_title: 'मेरी प्रोफाइल',
    profile_upload: 'डिस्प्ले पिक्चर अपलोड करें',
    profile_remove: 'तस्वीर हटाएं',
    profile_best: 'सर्वश्रेष्ठ परिणाम: वर्गाकार छवि, 2MB तक।',
    profile_name: 'पूरा नाम',
    profile_email: 'ईमेल',
    profile_phone: 'फोन',
    profile_password: 'नया पासवर्ड (वैकल्पिक)',
    profile_password_placeholder: 'वर्तमान रखने के लिए खाली छोड़ें',
    profile_save: 'परिवर्तन सहेजें',
    
    // Footer
    footer_quick: 'त्वरित लिंक',
    footer_support: 'सहायता',
    footer_payment: 'भुगतान भागीदार',
    footer_copyright: '© 2026 टोहफा। भारत में 💜 से बनाया गया',
    footer_call: '1800-123-4567',
    footer_email: 'support@tohfah.in',
    footer_hours: 'सुबह 9 बजे - रात 9 बजे IST',
    
    // Messages
    msg_login_orders: 'अपने ऑर्डर देखने के लिए कृपया लॉगिन करें',
    msg_login_checkout: 'चेकआउट से पहले कृपया लॉगिन करें',
    msg_login_profile: 'प्रोफाइल देखने के लिए कृपया लॉगिन करें',
    msg_session_expired: 'सत्र समाप्त हो गया। कृपया फिर से लॉगिन करें।',
    msg_fill_required: 'कृपया सभी आवश्यक फ़ील्ड भरें',
    msg_valid_phone: 'कृपया एक वैध 10 अंकों का फोन नंबर दर्ज करें',
    msg_valid_pincode: 'कृपया एक वैध 6 अंकों का पिनकोड दर्ज करें',
    msg_valid_email: 'कृपया एक वैध ईमेल पता दर्ज करें',
    msg_select_payment: 'कृपया एक भुगतान विधि चुनें',
    msg_order_limit: 'ऑर्डर सीमा पूरी हुई। कृपया सहायता से संपर्क करें।',
    msg_order_success: 'ऑर्डर सफलतापूर्वक हो गया',
    msg_order_failed: 'ऑर्डर करने में विफल। कृपया पुनः प्रयास करें।',
    msg_profile_updated: 'प्रोफाइल सफलतापूर्वक अपडेट हो गई',
    msg_profile_failed: 'प्रोफाइल सहेजने में विफल',
    msg_logged_out: 'सफलतापूर्वक लॉगआउट हो गया',
    msg_logged_out_local: 'स्थानीय रूप से लॉगआउट हो गया',
  }
};

// ==================== Config & State ====================
const defaultConfig = {
  site_title: 'Tohfah',
  tagline: 'Premium Gifting for Every Occasion',
  hero_heading: 'Send Love, Wrapped Beautifully',
  hero_subtext: 'Curated gifts for every celebration. From Diwali to birthdays, surprise your loved ones across India with thoughtfully chosen presents.',
  background_color: '#faf5ff',
  surface_color: '#ffffff',
  text_color: '#1f1f1f',
  primary_action_color: '#9333ea',
  secondary_action_color: '#7e22ce'
};

let config = { ...defaultConfig };
let currentLanguage = 'en';
let cart = [];
let orders = [];
let products = [];
let currentCategory = '';
let currentFilters = {};
let isDarkMode = false;
let currentPage = 'home';
let currentUser = null;
let currentSessionToken = '';
let profileData = null;
let profileImageDraft = null;
const validPages = new Set(['home', 'gifts', 'occasions', 'orders', 'profile']);

// ==================== Language Functions ====================
function t(key) {
  const lang = translations[currentLanguage] || translations.en;
  return lang[key] || key;
}

function loadSavedLanguage() {
  try {
    const savedLang = localStorage.getItem('tohfahLanguage');
    if (savedLang && languages[savedLang]) {
      currentLanguage = savedLang;
    }
  } catch (error) {
    console.error('Error loading language:', error);
  }
}

function changeLanguage(langCode) {
  if (!languages[langCode]) return;
  
  currentLanguage = langCode;
  localStorage.setItem('tohfahLanguage', langCode);
  applyLanguage();
  updateLanguageButton();
  closeLanguageMenu();
}

function applyLanguage() {
  // Navigation
  updateText('nav-home-link', t('nav_home'));
  updateText('nav-gifts-link', t('nav_gifts'));
  updateText('nav-occasions-link', t('nav_occasions'));
  updateText('nav-orders-link', t('nav_orders'));
  
  // Hero Section
  updateText('hero-tagline', t('hero_tagline'));
  updateText('hero-heading', t('hero_heading'));
  updateText('hero-subtext', t('hero_subtext'));
  updateText('hero-explore-btn', t('hero_explore'));
  updateText('hero-shop-btn', t('hero_shop_occasion'));
  
  // Categories Section
  updateText('category-title', t('category_title'));
  
  // Occasions Section
  updateText('occasions-title', t('occasions_title'));
  updateText('occasions-subtitle', t('occasions_subtitle'));
  
  // Why Choose Us
  updateText('why-title', t('why_title'));
  
  // Gifts Page
  updateText('gifts-title', t('gifts_title'));
  updateText('gifts-smart-finder', t('gifts_smart_finder'));
  
  // Category Chips
  updateText('chip-all', t('chip_all'));
  updateText('chip-flowers', t('chip_flowers'));
  updateText('chip-sweets', t('chip_sweets'));
  updateText('chip-cakes', t('chip_cakes'));
  updateText('chip-electronics', t('chip_electronics'));
  updateText('chip-fashion', t('chip_fashion'));
  updateText('chip-personalized', t('chip_personalized'));
  updateText('chip-hampers', t('chip_hampers'));
  
  // Cart
  updateText('cart-title', t('cart_title'));
  updateText('cart-checkout-btn', t('cart_checkout'));
  
  // Checkout
  updateText('checkout-title', t('checkout_title'));
  updateText('checkout-recipient-title', t('checkout_recipient'));
  updateText('checkout-sender-title', t('checkout_sender'));
  updateText('checkout-payment-title', t('checkout_payment'));
  updateText('checkout-summary-title', t('checkout_order_summary'));
  updateText('place-order-text', t('checkout_place_order'));
  
  // Success Modal
  updateText('success-title', t('success_title'));
  updateText('success-message', t('success_message'));
  updateText('success-order-label', t('success_order_id'));
  updateText('success-continue-btn', t('success_continue'));
  
  // Orders Page
  updateText('orders-title', t('orders_title'));
  updateText('no-orders-title', t('orders_no'));
  updateText('no-orders-message', t('orders_no_message'));
  updateText('orders-browse-btn', t('orders_browse'));
  
  // Profile Page
  updateText('profile-title', t('profile_title'));
  updateText('save-profile-btn', t('profile_save'));
  
  // Footer
  updateText('footer-quick-title', t('footer_quick'));
  updateText('footer-support-title', t('footer_support'));
  updateText('footer-payment-title', t('footer_payment'));
  
  // Update filter dropdown options
  updateFilterOptions();
  
  // Re-render products to show empty state message in correct language
  renderProducts();
  
  // Update profile status if visible
  renderProfilePage();
}

function updateText(elementId, text) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = text;
  }
}

function updateFilterOptions() {
  // Update occasion select options
  const occasionSelect = document.getElementById('filter-occasion');
  if (occasionSelect) {
    occasionSelect.options[0].text = t('gifts_all_occasions');
  }
  
  // Update gender select options
  const genderSelect = document.getElementById('filter-gender');
  if (genderSelect) {
    genderSelect.options[0].text = t('gifts_all');
    genderSelect.options[1].text = '👨 ' + t('gifts_for_him');
    genderSelect.options[2].text = '👩 ' + t('gifts_for_her');
    genderSelect.options[3].text = '🎁 ' + t('gifts_unisex');
  }
  
  // Update age select options
  const ageSelect = document.getElementById('filter-age');
  if (ageSelect) {
    ageSelect.options[0].text = t('gifts_all_ages');
    ageSelect.options[1].text = '👶 ' + t('gifts_kids');
    ageSelect.options[2].text = '🧑 ' + t('gifts_teens');
    ageSelect.options[3].text = '👨 ' + t('gifts_adults');
    ageSelect.options[4].text = '👴 ' + t('gifts_seniors');
  }
  
  // Update price select options
  const priceSelect = document.getElementById('filter-price');
  if (priceSelect) {
    priceSelect.options[0].text = t('gifts_all_prices');
    priceSelect.options[1].text = t('gifts_under_500');
    priceSelect.options[2].text = t('gifts_500_2000');
    priceSelect.options[3].text = t('gifts_2000_5000');
    priceSelect.options[4].text = t('gifts_above_5000');
  }
}

function updateLanguageButton() {
  const btn = document.getElementById('language-btn-text');
  if (btn && languages[currentLanguage]) {
    btn.textContent = languages[currentLanguage].nativeName;
  }
}

function toggleLanguageMenu() {
  const menu = document.getElementById('language-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

function closeLanguageMenu() {
  const menu = document.getElementById('language-menu');
  if (menu) {
    menu.classList.add('hidden');
  }
}

// ==================== API Functions ====================
async function fetchProducts() {
  try {
    const response = await fetch(`${API_BASE_URL}/products`);
    if (response.ok) {
      products = await response.json();
    } else {
      console.error('Failed to fetch products');
    }
  } catch (error) {
    console.error('Error fetching products:', error);
  }
}

async function fetchOrders() {
  if (!currentUser || !currentUser.id) {
    orders = [];
    renderOrders();
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/orders/user/${currentUser.id}`);
    if (response.ok) {
      orders = await response.json();
      renderOrders();
    } else {
      orders = [];
      renderOrders();
    }
  } catch (error) {
    console.error('Error fetching orders:', error);
    orders = [];
    renderOrders();
  }
}

async function createOrder(orderData) {
  try {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData)
    });
    const data = await response.json();
    return { ok: response.ok, ...data };
  } catch (error) {
    console.error('Error creating order:', error);
    return { ok: false, success: false, message: 'Failed to create order' };
  }
}

async function updateOrderStatus(orderId, status) {
  try {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status })
    });
    const data = await response.json();
    return { ok: response.ok, ...data };
  } catch (error) {
    console.error('Error updating order status:', error);
    return { ok: false, success: false, message: 'Failed to update order status' };
  }
}

async function signup(userData) {
  try {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    return await response.json();
  } catch (error) {
    console.error('Error signing up:', error);
    return { success: false, message: 'Failed to signup' };
  }
}

async function login(userData) {
  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    return await response.json();
  } catch (error) {
    console.error('Error logging in:', error);
    return { success: false, message: 'Failed to login' };
  }
}


async function logout(sessionToken) {
  try {
    const response = await fetch(`${API_BASE_URL}/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ session_token: sessionToken })
    });
    return await response.json();
  } catch (error) {
    console.error('Error logging out:', error);
    return { success: false, message: 'Failed to logout' };
  }
}

async function fetchProfile() {
  try {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${currentSessionToken}`,
      },
    });
    const data = await response.json();
    return { ok: response.ok, ...data };
  } catch (error) {
    console.error('Error fetching profile:', error);
    return { ok: false, success: false, message: 'Failed to fetch profile' };
  }
}

async function saveProfile(payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${currentSessionToken}`,
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    return { ok: response.ok, ...data };
  } catch (error) {
    console.error('Error saving profile:', error);
    return { ok: false, success: false, message: 'Failed to save profile' };
  }
}

async function validateSessionToken(sessionToken) {
  try {
    const response = await fetch(`${API_BASE_URL}/session/validate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ session_token: sessionToken })
    });
    const data = await response.json();
    return { ok: response.ok, ...data };
  } catch (error) {
    console.error('Error validating session:', error);
    return { ok: false, success: false, valid: false };
  }
}

function loadCurrentUser() {
  try {
    const savedUser = localStorage.getItem('tohfahUser');
    currentUser = savedUser ? JSON.parse(savedUser) : null;
    currentSessionToken = localStorage.getItem('tohfahSessionToken') || '';
  } catch (error) {
    currentUser = null;
    currentSessionToken = '';
  }
}


function saveCurrentSession(user, token) {
  currentUser = user || null;
  currentSessionToken = token || '';

  if (currentUser && currentSessionToken) {
    localStorage.setItem('tohfahUser', JSON.stringify(currentUser));
    localStorage.setItem('tohfahSessionToken', currentSessionToken);
  } else {
    localStorage.removeItem('tohfahUser');
    localStorage.removeItem('tohfahSessionToken');
  }
}

async function validateStoredSession() {
  if (!currentUser || !currentSessionToken) {
    clearCurrentUser();
    return;
  }

  const result = await validateSessionToken(currentSessionToken);
  if (!result.ok || !result.valid || !result.user) {
    clearCurrentUser();
    showInlineMessage('Session expired. Please login again.', 'error');
    return;
  }

  currentUser = result.user;
  localStorage.setItem('tohfahUser', JSON.stringify(currentUser));
}

function clearCurrentUser() {
  currentUser = null;
  currentSessionToken = '';
  profileData = null;
  profileImageDraft = null;
  localStorage.removeItem('tohfahUser');
  localStorage.removeItem('tohfahSessionToken');
  orders = [];
  renderOrders();
  renderProfilePage();
  refreshAuthUI();
}

function isAuthenticated() {
  return Boolean(currentUser && currentUser.id && currentSessionToken);
}


function getInitials(name, email) {
  const value = (name || '').trim();
  if (value) {
    const parts = value.split(/\s+/).filter(Boolean);
    const initials = parts.slice(0, 2).map(part => part[0]).join('').toUpperCase();
    if (initials) return initials;
  }
  const fallback = ((email || '').trim()[0] || 'U').toUpperCase();
  return fallback;
}

function renderAvatar(imgEl, fallbackEl, imageData, initials) {
  if (!imgEl || !fallbackEl) return;
  if (imageData) {
    imgEl.src = imageData;
    imgEl.classList.remove('hidden');
    fallbackEl.classList.add('hidden');
    return;
  }
  imgEl.classList.add('hidden');
  fallbackEl.classList.remove('hidden');
  fallbackEl.textContent = initials || 'U';
}

function updateProfileStatus(message, type = 'info') {
  const status = document.getElementById('profile-status');
  if (!status) return;
  status.textContent = message || '';
  if (type === 'error') {
    status.style.color = '#dc2626';
  } else if (type === 'success') {
    status.style.color = '#16a34a';
  } else {
    status.style.color = 'var(--text-secondary)';
  }
}

function renderProfilePage() {
  const nameInput = document.getElementById('profile-name');
  const emailInput = document.getElementById('profile-email');
  const phoneInput = document.getElementById('profile-phone');
  const passwordInput = document.getElementById('profile-password');
  const avatarImg = document.getElementById('profile-avatar-img');
  const avatarFallback = document.getElementById('profile-avatar-fallback');
  const imageInput = document.getElementById('profile-image-input');
  const removeButton = document.getElementById('remove-profile-image-btn');
  const saveButton = document.getElementById('save-profile-btn');

  if (!nameInput || !emailInput || !phoneInput || !passwordInput || !avatarImg || !avatarFallback) {
    return;
  }

  const source = profileData || {};
  const displayName = source.full_name || currentUser?.name || '';
  const email = source.email || currentUser?.email || '';
  const phone = source.phone || currentUser?.phone || '';

  nameInput.value = displayName;
  emailInput.value = email;
  phoneInput.value = phone;
  passwordInput.value = '';

  profileImageDraft = source.profile_image || null;
  const initials = getInitials(displayName, email);
  renderAvatar(avatarImg, avatarFallback, profileImageDraft, initials);

  const canEdit = isAuthenticated();
  [nameInput, emailInput, phoneInput, passwordInput, imageInput, removeButton, saveButton].forEach((el) => {
    if (!el) return;
    el.disabled = !canEdit;
  });

  updateProfileStatus(canEdit ? '' : 'Login from profile icon menu to edit your details.', canEdit ? 'info' : 'error');
}

async function fetchAndRenderProfile() {
  if (!isAuthenticated()) {
    profileData = null;
    profileImageDraft = null;
    renderProfilePage();
    refreshAuthUI();
    return;
  }

  const result = await fetchProfile();
  if (!result.ok || !result.success || !result.profile) {
    profileData = null;
    refreshAuthUI();
    return;
  }

  profileData = result.profile;
  if (result.user) {
    currentUser = result.user;
    localStorage.setItem('tohfahUser', JSON.stringify(currentUser));
  }

  renderProfilePage();
  refreshAuthUI();
}

function readAndResizeProfileImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        const sourceSize = Math.min(img.width, img.height);
        const sx = Math.floor((img.width - sourceSize) / 2);
        const sy = Math.floor((img.height - sourceSize) / 2);

        ctx.drawImage(img, sx, sy, sourceSize, sourceSize, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

function initializeProfileModule() {
  const form = document.getElementById('profile-form');
  const imageInput = document.getElementById('profile-image-input');
  const removeButton = document.getElementById('remove-profile-image-btn');

  if (!form || !imageInput || !removeButton) {
    return;
  }

  imageInput.addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      updateProfileStatus('Please select a valid image file', 'error');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      updateProfileStatus('Please upload an image under 2MB', 'error');
      return;
    }

    try {
      profileImageDraft = await readAndResizeProfileImage(file);
      const initials = getInitials(document.getElementById('profile-name')?.value, document.getElementById('profile-email')?.value);
      renderAvatar(
        document.getElementById('profile-avatar-img'),
        document.getElementById('profile-avatar-fallback'),
        profileImageDraft,
        initials
      );
      updateProfileStatus('Display picture ready. Save changes to apply.', 'info');
    } catch (error) {
      updateProfileStatus('Unable to process image. Try another file.', 'error');
    } finally {
      imageInput.value = '';
    }
  });

  removeButton.addEventListener('click', () => {
    profileImageDraft = null;
    const initials = getInitials(document.getElementById('profile-name')?.value, document.getElementById('profile-email')?.value);
    renderAvatar(
      document.getElementById('profile-avatar-img'),
      document.getElementById('profile-avatar-fallback'),
      null,
      initials
    );
    updateProfileStatus('Display picture removed. Save changes to apply.', 'info');
  });


  document.addEventListener('click', (event) => {
    const menu = document.getElementById('profile-menu');
    const avatarButton = document.getElementById('nav-avatar-btn');
    if (!menu || !avatarButton) return;
    if (menu.contains(event.target) || avatarButton.contains(event.target)) return;
    closeProfileMenu();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!isAuthenticated()) {
      updateProfileStatus('Please login to update profile', 'error');
      return;
    }

    const saveButton = document.getElementById('save-profile-btn');
    const name = (document.getElementById('profile-name')?.value || '').trim();
    const email = (document.getElementById('profile-email')?.value || '').trim().toLowerCase();
    const phone = (document.getElementById('profile-phone')?.value || '').trim();
    const password = (document.getElementById('profile-password')?.value || '');

    if (!name || !email || !phone) {
      updateProfileStatus('Name, email and phone are required', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      updateProfileStatus('Please enter a valid email address', 'error');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      updateProfileStatus('Please enter a valid 10-digit phone number', 'error');
      return;
    }

    if (password && password.length < 4) {
      updateProfileStatus('Password must be at least 4 characters', 'error');
      return;
    }

    if (saveButton) saveButton.disabled = true;
    updateProfileStatus('Saving profile...');

    const payload = {
      name,
      email,
      phone,
      password,
      profile_image: profileImageDraft,
    };

    const result = await saveProfile(payload);

    if (!result.ok || !result.success || !result.profile || !result.user) {
      updateProfileStatus(result.message || 'Failed to save profile', 'error');
      if (saveButton) saveButton.disabled = false;
      return;
    }

    currentUser = result.user;
    localStorage.setItem('tohfahUser', JSON.stringify(currentUser));
    profileData = result.profile;
    renderProfilePage();
    refreshAuthUI();
    updateProfileStatus('Profile updated successfully', 'success');
    showInlineMessage('Profile updated successfully', 'success');

    if (saveButton) saveButton.disabled = false;
  });
}

function refreshAuthUI() {
  const navAvatarBtn = document.getElementById('nav-avatar-btn');
  const navAvatarImg = document.getElementById('nav-avatar-img');
  const navAvatarFallback = document.getElementById('nav-avatar-fallback');
  const profileMenuAuthBtn = document.getElementById('profile-menu-auth-btn');
  const profileMenuProfileBtn = document.getElementById('profile-menu-profile-btn');

  if (navAvatarBtn) navAvatarBtn.classList.remove('hidden');
  if (profileMenuAuthBtn) profileMenuAuthBtn.textContent = isAuthenticated() ? 'Logout' : 'Login';
  if (profileMenuProfileBtn) profileMenuProfileBtn.classList.toggle('hidden', !isAuthenticated());

  const name = profileData?.full_name || currentUser?.name;
  const email = profileData?.email || currentUser?.email;
  const imageData = profileData?.profile_image || null;
  renderAvatar(navAvatarImg, navAvatarFallback, imageData, getInitials(name, email));
}


function closeProfileMenu() {
  const menu = document.getElementById('profile-menu');
  if (menu) menu.classList.add('hidden');
}

function toggleProfileMenu(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById('profile-menu');
  if (!menu) return;
  menu.classList.toggle('hidden');
}

function handleProfileMenuProfile() {
  closeProfileMenu();
  if (!isAuthenticated()) {
    showInlineMessage('Please login to view profile', 'error');
    window.location.href = '/login?next=profile';
    return;
  }
  showPage('profile');
}

function handleProfileMenuAuth() {
  closeProfileMenu();
  handleProfileAuthAction();
}

async function handleProfileAuthAction() {
  if (isAuthenticated()) {
    const result = await logout(currentSessionToken);
    clearCurrentUser();
    if (!result.success) {
      showInlineMessage(result.message || 'Logged out locally', 'error');
    } else {
      showInlineMessage('Logged out successfully', 'success');
    }
    renderProfilePage();
    showPage('home');
    return;
  }
  window.location.href = '/login?next=profile';
}

// ==================== SDK Initialization ====================
const dataHandler = {
  onDataChanged(data) {
    orders = data;
    renderOrders();
  }
};

async function initializeApp() {
  // Initialize Element SDK
  if (window.elementSdk) {
    window.elementSdk.init({
      defaultConfig,
      onConfigChange: async (newConfig) => {
        config = { ...defaultConfig, ...newConfig };
        applyConfig();
      },
      mapToCapabilities: (cfg) => ({
        recolorables: [
          {
            get: () => cfg.background_color || defaultConfig.background_color,
            set: (v) => { cfg.background_color = v; window.elementSdk.setConfig({ background_color: v }); }
          },
          {
            get: () => cfg.surface_color || defaultConfig.surface_color,
            set: (v) => { cfg.surface_color = v; window.elementSdk.setConfig({ surface_color: v }); }
          },
          {
            get: () => cfg.text_color || defaultConfig.text_color,
            set: (v) => { cfg.text_color = v; window.elementSdk.setConfig({ text_color: v }); }
          },
          {
            get: () => cfg.primary_action_color || defaultConfig.primary_action_color,
            set: (v) => { cfg.primary_action_color = v; window.elementSdk.setConfig({ primary_action_color: v }); }
          },
          {
            get: () => cfg.secondary_action_color || defaultConfig.secondary_action_color,
            set: (v) => { cfg.secondary_action_color = v; window.elementSdk.setConfig({ secondary_action_color: v }); }
          }
        ],
        borderables: [],
        fontEditable: undefined,
        fontSizeable: undefined
      }),
      mapToEditPanelValues: (cfg) => new Map([
        ['site_title', cfg.site_title || defaultConfig.site_title],
        ['tagline', cfg.tagline || defaultConfig.tagline],
        ['hero_heading', cfg.hero_heading || defaultConfig.hero_heading],
        ['hero_subtext', cfg.hero_subtext || defaultConfig.hero_subtext]
      ])
    });
  }

  // Initialize Data SDK
  if (window.dataSdk) {
    const result = await window.dataSdk.init(dataHandler);
    if (!result.isOk) {
      console.error('Failed to initialize data SDK');
    }
  }

  loadCurrentUser();
  initializeProfileModule();
  refreshAuthUI();
  await validateStoredSession();
  await fetchAndRenderProfile();
  refreshAuthUI();

  // Load database-backed data before initial render
  await fetchProducts();
  await fetchOrders();

  initializeTheme();
  initializeNavigation();
  
  // Initialize language
  loadSavedLanguage();
  updateLanguageButton();
  applyLanguage();

  // Initial render
  applyConfig();
  renderProducts();
  updateCartUI();
}

// ==================== Config Application ====================
function applyConfig() {
  const titleEl = document.getElementById('nav-title');
  const taglineEl = document.getElementById('hero-tagline');
  const headingEl = document.getElementById('hero-heading');
  const subtextEl = document.getElementById('hero-subtext');

  if (titleEl) titleEl.textContent = config.site_title || defaultConfig.site_title;
  if (taglineEl) taglineEl.textContent = config.tagline || defaultConfig.tagline;
  if (headingEl) {
    const heading = config.hero_heading || defaultConfig.hero_heading;
    const words = heading.split(' ');
    const lastWord = words.pop();
    headingEl.innerHTML = `${words.join(' ')} <span class="gradient-text">${lastWord}</span>`;
  }
  if (subtextEl) subtextEl.textContent = config.hero_subtext || defaultConfig.hero_subtext;
}

// ==================== Page Navigation ====================
function initializeNavigation() {
  const hashPage = window.location.hash.replace('#', '').trim();
  const initialPage = validPages.has(hashPage) ? hashPage : 'home';

  history.replaceState({ page: initialPage }, '', `#${initialPage}`);
  showPage(initialPage, { pushState: false });

  window.addEventListener('popstate', (event) => {
    const pageFromState = event.state?.page;
    const pageFromHash = window.location.hash.replace('#', '').trim();
    const targetPage = validPages.has(pageFromState)
      ? pageFromState
      : (validPages.has(pageFromHash) ? pageFromHash : 'home');
    showPage(targetPage, { pushState: false });
  });
}

function showPage(page, options = {}) {
  const { pushState = true } = options;
  const safePage = validPages.has(page) ? page : 'home';

  if (safePage === 'orders' && !isAuthenticated()) {
    showInlineMessage('Please login to view your orders', 'error');
    window.location.href = '/login?next=orders';
    return;
  }

  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById(`${safePage}-page`).classList.remove('hidden');
  if (safePage === 'profile') {
    renderProfilePage();
  }
  currentPage = safePage;
  if (pushState) {
    history.pushState({ page: safePage }, '', `#${safePage}`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== Dark Mode ====================
function applyTheme() {
  document.documentElement.classList.toggle('dark', isDarkMode);
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.textContent = isDarkMode ? '\u2600\uFE0F' : '\uD83C\uDF19';
  }
}

function initializeTheme() {
  const savedTheme = localStorage.getItem('theme');
  isDarkMode = savedTheme === 'dark';
  applyTheme();
}

function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  applyTheme();
}

// ==================== Products ====================
function renderProducts() {
  const grid = document.getElementById('products-grid');
  let filtered = [...products];

  // Apply category filter
  if (currentCategory) {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  // Apply occasion filter
  const occasion = document.getElementById('filter-occasion')?.value;
  if (occasion) {
    filtered = filtered.filter(p => p.occasions.includes(occasion));
  }

  // Apply gender filter
  const gender = document.getElementById('filter-gender')?.value;
  if (gender) {
    filtered = filtered.filter(p => p.gender === gender || p.gender === 'unisex');
  }

  // Apply age filter
  const age = document.getElementById('filter-age')?.value;
  if (age) {
    filtered = filtered.filter(p => Array.isArray(p.age_groups) && p.age_groups.includes(age));
  }

  // Apply price filter
  const price = document.getElementById('filter-price')?.value;
  if (price) {
    switch (price) {
      case 'budget': filtered = filtered.filter(p => p.price < 500); break;
      case 'mid': filtered = filtered.filter(p => p.price >= 500 && p.price <= 2000); break;
      case 'premium': filtered = filtered.filter(p => p.price > 2000 && p.price <= 5000); break;
      case 'luxury': filtered = filtered.filter(p => p.price > 5000); break;
    }
  }

  grid.innerHTML = filtered.length === 0 
    ? `<div class="col-span-full text-center py-12">
        <span class="text-4xl block mb-4">🔍</span>
        <p style="color: var(--text-secondary)">No gifts found matching your criteria</p>
      </div>`
    : filtered.map(p => `
      <div class="product-card rounded-2xl overflow-hidden">
        <div class="h-40 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 flex items-center justify-center overflow-hidden">
          ${p.image_url
            ? `<img src="${p.image_url}" alt="${p.name}" class="w-full h-full object-cover">`
            : `<span class="text-xs font-medium tracking-wide uppercase" style="color: var(--text-secondary)">Product Image</span>`
          }
        </div>
        <div class="p-4">
          <h3 class="font-medium mb-1 line-clamp-1" style="color: var(--text-primary)">${p.name}</h3>
          <p class="text-xs mb-2" style="color: var(--text-secondary)">${p.description || ''}</p>
          <div class="flex items-center justify-between">
            <span class="font-semibold" style="color: var(--accent)">₹${p.price.toLocaleString('en-IN')}</span>
            <button onclick="addToCart('${p.id}')" class="btn-primary px-3 py-1 rounded-lg text-sm">Add</button>
          </div>
        </div>
      </div>
    `).join('');
}

function filterByCategory(category) {
  currentCategory = category;
  document.querySelectorAll('[id^="chip-"]').forEach(chip => chip.classList.remove('active'));
  document.getElementById(`chip-${category || 'all'}`)?.classList.add('active');
  showPage('gifts');
  renderProducts();
}

function filterByOccasion(occasion) {
  showPage('gifts');
  const select = document.getElementById('filter-occasion');
  if (select) select.value = occasion;
  applyFilters();
}

function applyFilters() {
  renderProducts();
}

// ==================== Cart ====================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCartUI();
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartUI();
    }
  }
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  countEl.textContent = totalCount;
  countEl.classList.toggle('hidden', totalCount === 0);

  const itemsEl = document.getElementById('cart-items');
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="text-center py-12">
        <span class="text-4xl block mb-4">🛒</span>
        <p style="color: var(--text-secondary)">Your cart is empty</p>
      </div>
    `;
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="flex gap-4 mb-4 pb-4 border-b" style="border-color: var(--border)">
        <div class="w-16 h-16 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center overflow-hidden flex-shrink-0">
          ${item.image_url
            ? `<img src="${item.image_url}" alt="${item.name}" class="w-full h-full object-cover">`
            : `<span class="text-[10px] font-medium tracking-wide uppercase" style="color: var(--text-secondary)">Image</span>`
          }
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="font-medium text-sm line-clamp-1" style="color: var(--text-primary)">${item.name}</h4>
          <p class="text-sm" style="color: var(--accent)">₹${item.price.toLocaleString('en-IN')}</p>
          <div class="flex items-center gap-2 mt-2">
            <button onclick="updateQuantity('${item.id}', -1)" class="w-6 h-6 rounded bg-purple-100 dark:bg-purple-900/30 text-sm">-</button>
            <span class="text-sm font-medium" style="color: var(--text-primary)">${item.quantity}</span>
            <button onclick="updateQuantity('${item.id}', 1)" class="w-6 h-6 rounded bg-purple-100 dark:bg-purple-900/30 text-sm">+</button>
            <button onclick="removeFromCart('${item.id}')" class="ml-auto text-red-500 text-sm">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('cart-total').textContent = `₹${total.toLocaleString('en-IN')}`;
  document.getElementById('checkout-btn').disabled = cart.length === 0;
}

function openCart() {
  document.getElementById('cart-overlay').classList.remove('hidden');
}

function closeCart() {
  document.getElementById('cart-overlay').classList.add('hidden');
}

// ==================== Checkout ====================
function openCheckout() {
  if (cart.length === 0) return;
  if (!isAuthenticated()) {
    showInlineMessage('Please login before checkout', 'error');
    window.location.href = '/login?next=home';
    return;
  }

  closeCart();
  document.getElementById('checkout-modal').classList.remove('hidden');

  const senderNameEl = document.getElementById('sender-name');
  const senderEmailEl = document.getElementById('sender-email');
  if (senderNameEl && currentUser?.name) senderNameEl.value = currentUser.name;
  if (senderEmailEl && currentUser?.email) senderEmailEl.value = currentUser.email;

  goToStep(1);
  renderCheckoutSummary();
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.add('hidden');
}

function goToStep(step) {
  for (let i = 1; i <= 3; i++) {
    document.getElementById(`checkout-step${i}`).classList.toggle('hidden', i !== step);
    const indicator = document.getElementById(`step${i}-indicator`);
    if (i < step) {
      indicator.classList.add('bg-purple-600', 'text-white');
      indicator.classList.remove('bg-purple-200', 'dark:bg-purple-800', 'text-purple-600');
    } else if (i === step) {
      indicator.classList.add('bg-purple-600', 'text-white');
      indicator.classList.remove('bg-purple-200', 'dark:bg-purple-800', 'text-purple-600');
    } else {
      indicator.classList.remove('bg-purple-600', 'text-white');
      indicator.classList.add('bg-purple-200', 'dark:bg-purple-800', 'text-purple-600');
    }
  }
}

function nextStep(step) {
  // Validate current step
  if (step === 2) {
    const name = document.getElementById('recipient-name').value;
    const phone = document.getElementById('recipient-phone').value;
    const address = document.getElementById('recipient-address').value;
    const city = document.getElementById('recipient-city').value;
    const state = document.getElementById('recipient-state').value;
    const pincode = document.getElementById('recipient-pincode').value;

    if (!name || !phone || !address || !city || !state || !pincode) {
      showInlineMessage('Please fill all required fields', 'error');
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      showInlineMessage('Please enter a valid 10-digit phone number', 'error');
      return;
    }
    if (!/^\d{6}$/.test(pincode)) {
      showInlineMessage('Please enter a valid 6-digit pincode', 'error');
      return;
    }
  }
  if (step === 3) {
    const senderName = document.getElementById('sender-name').value;
    const senderEmail = document.getElementById('sender-email').value;

    if (!senderName || !senderEmail) {
      showInlineMessage('Please fill your name and email', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      showInlineMessage('Please enter a valid email address', 'error');
      return;
    }
  }
  goToStep(step);
}

function prevStep(step) {
  goToStep(step);
}

function selectPayment(method) {
  document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
  document.querySelector(`[onclick="selectPayment('${method}')"]`).classList.add('selected');
  document.getElementById(`pay-${method}`).checked = true;
}

function renderCheckoutSummary() {
  const summary = document.getElementById('checkout-summary');
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  summary.innerHTML = cart.map(item => `
    <div class="flex justify-between text-sm">
      <span style="color: var(--text-secondary)">${item.name} × ${item.quantity}</span>
      <span style="color: var(--text-primary)">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
    </div>
  `).join('');

  document.getElementById('checkout-total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function showInlineMessage(message, type) {
  // Create inline message element
  const existingMsg = document.querySelector('.inline-message');
  if (existingMsg) existingMsg.remove();

  const msgEl = document.createElement('div');
  msgEl.className = `inline-message fixed top-20 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-xl shadow-lg z-[100] ${type === 'error' ? 'bg-red-500' : 'bg-green-500'} text-white font-medium`;
  msgEl.textContent = message;
  document.body.appendChild(msgEl);

  setTimeout(() => msgEl.remove(), 3000);
}

// ==================== Order Submission ====================
document.getElementById('checkout-form').addEventListener('submit', async function(e) {
  e.preventDefault();

  const payment = document.querySelector('input[name="payment"]:checked');
  if (!payment) {
    showInlineMessage('Please select a payment method', 'error');
    return;
  }

  const btn = document.getElementById('place-order-btn');
  const btnText = document.getElementById('place-order-text');
  const btnLoading = document.getElementById('place-order-loading');

  btn.disabled = true;
  btnText.classList.add('hidden');
  btnLoading.classList.remove('hidden');

  // Check order limit
  if (orders.length >= 999) {
    showInlineMessage('Order limit reached. Please contact support.', 'error');
    btn.disabled = false;
    btnText.classList.remove('hidden');
    btnLoading.classList.add('hidden');
    return;
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const orderData = {
    user_id: currentUser?.id || null,
    recipient_name: document.getElementById('recipient-name').value,
    recipient_phone: document.getElementById('recipient-phone').value,
    recipient_address: document.getElementById('recipient-address').value,
    recipient_city: document.getElementById('recipient-city').value,
    recipient_state: document.getElementById('recipient-state').value,
    recipient_pincode: document.getElementById('recipient-pincode').value,
    sender_name: document.getElementById('sender-name').value,
    sender_email: document.getElementById('sender-email').value,
    payment_method: payment.value.toUpperCase(),
    gift_message: document.getElementById('gift-message').value || '',
    occasion: document.getElementById('gift-occasion').value || '',
    total_amount: total,
    items: cart.map(item => ({
      product_id: item.id,
      quantity: item.quantity,
      price_at_time: item.price
    }))
  };

  const result = await createOrder(orderData);
  if (result.ok && result.success && result.order) {
    orders.unshift(result.order);
    renderOrders();
    showSuccess(result.order.order_id);
  } else {
    showInlineMessage(result.message || 'Failed to place order. Please try again.', 'error');
  }

  btn.disabled = false;
  btnText.classList.remove('hidden');
  btnLoading.classList.add('hidden');
});

function showSuccess(orderId) {
  closeCheckout();
  cart = [];
  updateCartUI();
  document.getElementById('checkout-form').reset();
  document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));

  document.getElementById('success-order-id').textContent = orderId;
  document.getElementById('success-modal').classList.remove('hidden');
}

function closeSuccessModal() {
  document.getElementById('success-modal').classList.add('hidden');
  showPage('home');
}

async function markOrderDelivered(orderId) {
  const result = await updateOrderStatus(orderId, 'Delivered');
  if (!result.ok || !result.success || !result.order) {
    showInlineMessage(result.message || 'Failed to update order status', 'error');
    return;
  }

  orders = orders.map(order => order.order_id === orderId ? result.order : order);
  renderOrders();
  showInlineMessage(`Order ${orderId} marked as delivered`, 'success');
}

// ==================== Orders ====================
function renderOrders() {
  const list = document.getElementById('orders-list');
  const noOrders = document.getElementById('no-orders');

  if (orders.length === 0) {
    list.innerHTML = '';
    noOrders.classList.remove('hidden');
    return;
  }

  noOrders.classList.add('hidden');
  list.innerHTML = orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).map(order => `
    <div class="glass-card rounded-2xl p-6 mb-4">
      <div class="flex flex-wrap items-start justify-between gap-4 mb-4">
        <div>
          <p class="text-sm" style="color: var(--text-secondary)">Order ID</p>
          <p class="font-mono font-semibold" style="color: var(--accent)">${order.order_id}</p>
        </div>
        <div class="text-right">
          <p class="text-sm" style="color: var(--text-secondary)">${new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
          <span class="inline-block px-3 py-1 rounded-full text-xs font-medium ${order.status === 'Delivered' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : order.status === 'Shipped' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' : order.status === 'Cancelled' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'}">${order.status || 'Processing'}</span>
        </div>
      </div>
      <div class="grid md:grid-cols-2 gap-4 text-sm">
        <div>
          <p class="font-medium mb-1" style="color: var(--text-primary)">📦 Items</p>
          <p style="color: var(--text-secondary)">${(order.items || []).map(item => `${item.product_name || item.product_id} (${item.quantity})`).join(', ')}</p>
        </div>
        <div>
          <p class="font-medium mb-1" style="color: var(--text-primary)">📍 Delivery To</p>
          <p style="color: var(--text-secondary)">${order.recipient_name}, ${order.recipient_city}, ${order.recipient_state}</p>
        </div>
        <div>
          <p class="font-medium mb-1" style="color: var(--text-primary)">💳 Payment</p>
          <p style="color: var(--text-secondary)">${order.payment_method}</p>
        </div>
        <div>
          <p class="font-medium mb-1" style="color: var(--text-primary)">💰 Total</p>
          <p class="font-semibold" style="color: var(--accent)">₹${order.total_amount.toLocaleString('en-IN')}</p>
        </div>
      </div>
      ${order.gift_message ? `
        <div class="mt-4 p-3 rounded-lg" style="background: var(--bg-primary)">
          <p class="text-sm" style="color: var(--text-secondary)">💌 Gift Message: "${order.gift_message}"</p>
        </div>
      ` : ''}
      ${order.status !== 'Delivered' ? `
        <div class="mt-4 flex justify-end">
          <button onclick="markOrderDelivered('${order.order_id}')" class="btn-primary px-4 py-2 rounded-lg text-sm">
            Mark as Delivered
          </button>
        </div>
      ` : ''}
    </div>
  `).join('');
}

// ==================== Initialize ====================
initializeApp();
