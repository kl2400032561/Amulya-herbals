-- Insert Categories
INSERT INTO public.categories (id, name, slug, description) VALUES
('11111111-1111-1111-1111-111111111111', 'Hair Care', 'hair-care', 'Ayurvedic solutions for strong, healthy hair.'),
('22222222-2222-2222-2222-222222222222', 'Skin Care', 'skin-care', 'Natural herbal blends for radiant skin.'),
('33333333-3333-3333-3333-333333333333', 'Wellness', 'wellness', 'Traditional herbs for inner health and vitality.');

-- Insert Products
INSERT INTO public.products (id, category_id, name, slug, description, price, stock, image_url) VALUES
(gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'Bhringraj Hair Oil', 'bhringraj-hair-oil', 'Traditional Ayurvedic oil for hair growth and scalp nourishment.', 450.00, 50, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'Amla Reetha Shikakai Shampoo', 'amla-reetha-shikakai-shampoo', 'Gentle herbal cleanser for shiny, thick hair.', 350.00, 100, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'Neem Wood Comb', 'neem-wood-comb', 'Handcrafted neem wood comb to reduce dandruff and promote circulation.', 200.00, 200, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'Hibiscus Hair Mask', 'hibiscus-hair-mask', 'Deep conditioning hair mask with natural hibiscus extracts.', 400.00, 75, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'Brahmi Scalp Serum', 'brahmi-scalp-serum', 'Cooling scalp serum infused with Brahmi for stress relief.', 550.00, 40, '/images/products/placeholder.jpg'),

(gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'Kumkumadi Tailam', 'kumkumadi-tailam', 'Authentic saffron-based facial oil for a golden, radiant complexion.', 1200.00, 30, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'Sandalwood Face Pack', 'sandalwood-face-pack', 'Cooling sandalwood powder to soothe and brighten skin.', 300.00, 150, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'Rose Water Toner', 'rose-water-toner', 'Pure distilled rose water for hydration and pH balance.', 250.00, 120, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'Turmeric Glow Cream', 'turmeric-glow-cream', 'Daily moisturizing cream with the healing power of turmeric.', 450.00, 80, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'Neem Face Wash', 'neem-face-wash', 'Purifying face wash for clear, acne-free skin.', 280.00, 100, '/images/products/placeholder.jpg'),

(gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 'Ashwagandha Powder', 'ashwagandha-powder', 'Adaptogenic herb to manage stress and boost energy levels.', 400.00, 90, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 'Triphala Churna', 'triphala-churna', 'Classic Ayurvedic digestive formula for gut health.', 250.00, 110, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 'Chyawanprash', 'chyawanprash', 'Immunity boosting herbal jam rich in Vitamin C.', 550.00, 60, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 'Tulsi Drops', 'tulsi-drops', 'Concentrated holy basil extract for daily immunity.', 200.00, 140, '/images/products/placeholder.jpg'),
(gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 'Giloy Vati', 'giloy-vati', 'Herbal supplement to support healthy immune function.', 300.00, 85, '/images/products/placeholder.jpg');
