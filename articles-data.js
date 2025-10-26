// Articles Data - 5 Articles from January to August 2025
const articlesData = [
    {
        id: 1,
        title: "Top 10 Spring Fashion Trends for 2025",
        category: "fashion",
        date: "March 15, 2025",
        author: "Emma Williams",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
        excerpt: "Embrace feminine elegance this spring with flowy midi dresses, tailored blazers, and timeless pieces. Discover the sophisticated trends defining 2025.",
        content: `
            <div class="article-detail">
                <p>Spring 2025 fashion is all about feminine elegance and effortless sophistication. This season celebrates classic silhouettes with modern twists, featuring flowy fabrics, romantic details, and timeless pieces that every woman needs in her wardrobe. Let's explore the must-have trends that will define your spring style.</p>
                
                <img src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80" alt="Spring Fashion Clothing Rack" class="content-image">
                
                <h3>1. Flowy Midi Dresses</h3>
                <p>The feminine midi dress takes center stage this spring. Featuring lightweight fabrics that dance with every movement, these dresses in soft neutral tones and delicate prints are perfect for everything from brunch dates to garden parties. Look for designs with gathered waists and flowing skirts that create a graceful, romantic silhouette.</p>
                
                <img src="https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&q=80" alt="Elegant Midi Dress" class="content-image">
                
                <h3>2. Tailored Blazers in Neutral Tones</h3>
                <p>The structured blazer remains an essential piece, but this season it's all about impeccable tailoring and versatile neutral shades. Whether in classic beige, soft grey, or timeless black, a well-fitted blazer elevates any outfit. Pair it with jeans for casual elegance or dress it up with tailored trousers for a professional look.</p>
                
                <h3>3. Minimalist Chic</h3>
                <p>Less is more this spring. The minimalist aesthetic focuses on clean lines, quality fabrics, and timeless designs. Think classic white shirts, perfectly cut trousers, and simple yet elegant accessories. This trend emphasizes investing in versatile pieces that transcend seasonal changes and create a capsule wardrobe foundation.</p>
                
                <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" alt="Minimalist Fashion Style" class="content-image">
                
                <h3>4. Feminine Blouses with Delicate Details</h3>
                <p>Romantic blouses featuring subtle details like gathered necklines, soft ruffles, or elegant draping add a touch of femininity to your spring wardrobe. These pieces work beautifully tucked into high-waisted skirts or paired with tailored pants, creating a balance between professional and romantic.</p>
                
                <h2>Product Recommendations</h2>
                <div class="products-grid">
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1544441893-675973e31985?w=400&q=80" alt="Beige Blazer">
                        <h4>Classic Tailored Blazer</h4>
                        <p>Perfectly structured blazer in versatile beige. A timeless investment piece.</p>
                        <span class="price">$145.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80" alt="Flowing Dress">
                        <h4>Floral Midi Dress</h4>
                        <p>Lightweight flowing dress with delicate print. Perfect for spring occasions.</p>
                        <span class="price">$98.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&q=80" alt="White Blouse">
                        <h4>Silk-Blend Blouse</h4>
                        <p>Sophisticated blouse with gathered details in soft ivory.</p>
                        <span class="price">$79.99</span>
                    </div>
                </div>
                
                <h3>Building Your Spring Wardrobe</h3>
                <p>The key to mastering spring 2025 fashion is focusing on quality over quantity. Invest in versatile, well-made pieces in neutral colors that can be mixed and matched effortlessly. A classic blazer, a flowing midi dress, and elegant blouses form the foundation of a chic spring wardrobe. Add personality with carefully chosen accessories, and you'll have a timeless style that carries you through the season with confidence and grace.</p>
            </div>
        `
    },
    {
        id: 2,
        title: "The Ultimate Guide to Natural Skincare Routine",
        category: "beauty",
        date: "February 8, 2025",
        author: "Sophia Chen",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
        excerpt: "Transform your skin with natural ingredients. Learn how to create a simple yet effective skincare routine using gentle, natural products.",
        content: `
            <div class="article-detail">
                <p>In today's world of complicated skincare routines, sometimes the best approach is the simplest one. Natural skincare focuses on using gentle, plant-based ingredients that nourish your skin without harsh chemicals.</p>
                
                <img src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80" alt="Natural Skincare Products" class="content-image">
                
                <h3>Why Choose Natural Skincare?</h3>
                <p>Natural skincare products are formulated with ingredients derived from nature—plants, minerals, and other naturally occurring substances. These products are typically gentler on the skin, reducing the risk of irritation and allergic reactions. They're also better for the environment, as they're biodegradable and often come in eco-friendly packaging.</p>
                
                <h3>Morning Routine</h3>
                <p><strong>Step 1: Gentle Cleanser</strong><br>Start your day with a mild, pH-balanced cleanser. Look for ingredients like chamomile, aloe vera, or cucumber extract that cleanse without stripping your skin's natural oils.</p>
                
                <p><strong>Step 2: Toner</strong><br>Use a hydrating toner with rose water or green tea extract to balance your skin's pH and prepare it for the next steps.</p>
                
                <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80" alt="Skincare Application" class="content-image">
                
                <p><strong>Step 3: Serum</strong><br>Apply a vitamin C serum to brighten and protect your skin from environmental damage. Natural vitamin C sources include kakadu plum and sea buckthorn.</p>
                
                <p><strong>Step 4: Moisturizer</strong><br>Seal in hydration with a lightweight moisturizer containing ingredients like jojoba oil, shea butter, or hyaluronic acid from plant sources.</p>
                
                <p><strong>Step 5: Sunscreen</strong><br>Never skip sunscreen! Choose a mineral sunscreen with zinc oxide or titanium dioxide for natural, broad-spectrum protection.</p>
                
                <h3>Evening Routine</h3>
                <p>Your nighttime routine should focus on repair and rejuvenation. Double cleanse to remove makeup and impurities, then apply a nourishing night cream or facial oil rich in antioxidants.</p>
                
                <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80" alt="Night Skincare" class="content-image">
                
                <h2>Recommended Natural Skincare Products</h2>
                <div class="products-grid">
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80" alt="Gentle Cleanser">
                        <h4>Chamomile Gentle Cleanser</h4>
                        <p>Soothing cleanser with organic chamomile and aloe vera.</p>
                        <span class="price">$28.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80" alt="Vitamin C Serum">
                        <h4>Plant-Based Vitamin C Serum</h4>
                        <p>Brightening serum with kakadu plum extract and vitamin E.</p>
                        <span class="price">$42.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&q=80" alt="Natural Moisturizer">
                        <h4>Hydrating Facial Oil</h4>
                        <p>Nourishing blend of jojoba, rosehip, and argan oils.</p>
                        <span class="price">$35.99</span>
                    </div>
                </div>
                
                <h3>Pro Tips</h3>
                <p>Remember that consistency is key in skincare. Give new products at least 4-6 weeks to show results. Always patch test new products, even natural ones, to ensure you don't have any sensitivities. And most importantly, listen to your skin—what works for others might not work for you, and that's perfectly okay.</p>
            </div>
        `
    },
    {
        id: 3,
        title: "Transform Your Garden into a Spring Paradise",
        category: "home",
        date: "April 20, 2025",
        author: "Oliver Martinez",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
        excerpt: "Create a beautiful spring garden with our expert tips. From colorful blooms to sustainable gardening practices, bring your outdoor space to life.",
        content: `
            <div class="article-detail">
                <p>As winter fades away, it's the perfect time to transform your garden into a vibrant spring paradise. Whether you're a seasoned gardener or just starting out, these tips will help you create an outdoor space that's both beautiful and sustainable.</p>
                
                <img src="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80" alt="Spring Garden" class="content-image">
                
                <h3>Planning Your Spring Garden</h3>
                <p>Before you start planting, take time to plan your garden layout. Consider factors like sunlight exposure, soil type, and water drainage. Sketch out a rough design that includes areas for flowers, vegetables, and possibly a relaxation spot.</p>
                
                <h3>Best Spring Flowers to Plant</h3>
                <p><strong>Tulips</strong> - These classic spring flowers come in a rainbow of colors and are relatively easy to grow. Plant bulbs in fall for spring blooms, or purchase pre-grown plants for instant color.</p>
                
                <p><strong>Daffodils</strong> - Hardy and cheerful, daffodils are perfect for beginners. They naturalize well and will return year after year with minimal care.</p>
                
                <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80" alt="Spring Flowers" class="content-image">
                
                <p><strong>Pansies</strong> - These cold-tolerant flowers can be planted early in spring and provide color until the heat of summer arrives.</p>
                
                <h3>Sustainable Gardening Practices</h3>
                <p>Embrace eco-friendly gardening by composting kitchen scraps, collecting rainwater, and using organic fertilizers. Native plants require less water and maintenance while supporting local wildlife like butterflies and bees.</p>
                
                <h3>Creating a Pollinator-Friendly Garden</h3>
                <p>Support declining bee and butterfly populations by including pollinator-friendly plants like lavender, coneflowers, and bee balm. Avoid using pesticides, and leave some areas of your garden a bit wild to provide habitat for beneficial insects.</p>
                
                <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80" alt="Garden Tools" class="content-image">
                
                <h2>Essential Garden Products</h2>
                <div class="products-grid">
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?w=400&q=80" alt="Garden Tool Set">
                        <h4>Ergonomic Garden Tool Set</h4>
                        <p>Complete 5-piece set with comfortable grips and rust-resistant coating.</p>
                        <span class="price">$59.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80" alt="Watering Can">
                        <h4>Vintage Watering Can</h4>
                        <p>Classic design with 2-gallon capacity. Perfect for small gardens.</p>
                        <span class="price">$34.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1615671524827-c1fe3973b648?w=400&q=80" alt="Organic Fertilizer">
                        <h4>Organic Plant Food</h4>
                        <p>All-natural fertilizer for healthier plants and better blooms.</p>
                        <span class="price">$19.99</span>
                    </div>
                </div>
                
                <h3>Maintenance Tips</h3>
                <p>Regular maintenance is key to a thriving garden. Water deeply but less frequently to encourage strong root growth. Deadhead spent blooms to encourage more flowers, and mulch around plants to retain moisture and suppress weeds. With proper care, your spring garden will be a source of joy and beauty all season long.</p>
            </div>
        `
    },
    {
        id: 4,
        title: "Hidden Gems: 10 Underrated Travel Destinations for 2025",
        category: "travel",
        date: "January 12, 2025",
        author: "Alex Thompson",
        image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
        excerpt: "Skip the crowds and discover breathtaking destinations that offer authentic experiences. From charming coastal towns to mountain retreats, these hidden gems await.",
        content: `
            <div class="article-detail">
                <p>Tired of overcrowded tourist hotspots? 2025 is the year to explore lesser-known destinations that offer authentic experiences, stunning landscapes, and warm hospitality—all without the overwhelming crowds.</p>
                
                <img src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800&q=80" alt="Travel Destination" class="content-image">
                
                <h3>1. Sintra, Portugal</h3>
                <p>This enchanting town near Lisbon is straight out of a fairy tale. With its colorful palaces, mysterious gardens, and dramatic coastal cliffs, Sintra offers a perfect blend of history, culture, and natural beauty. Don't miss the iconic Pena Palace with its vibrant colors and panoramic views.</p>
                
                <h3>2. Lake Bled, Slovenia</h3>
                <p>This Alpine paradise features a stunning emerald-green lake with a picturesque island church at its center. The medieval castle perched on a cliff above the lake adds to the magical atmosphere. It's perfect for those seeking outdoor adventures combined with European charm.</p>
                
                <img src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800&q=80" alt="Mountain Lake" class="content-image">
                
                <h3>3. Chefchaouen, Morocco</h3>
                <p>Known as the "Blue Pearl," this mountain city is famous for its buildings painted in every shade of blue. Wander through narrow winding streets, discover local handicrafts, and enjoy the peaceful atmosphere that contrasts with Morocco's busier cities.</p>
                
                <h3>Travel Planning Tips</h3>
                <p>When visiting lesser-known destinations, take time to learn about local customs and traditions. Support local businesses by staying in family-run guesthouses and eating at local restaurants. Consider traveling during shoulder season (spring or fall) for better weather and fewer crowds.</p>
                
                <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80" alt="Travel Planning" class="content-image">
                
                <h3>Sustainable Travel</h3>
                <p>As you explore these beautiful destinations, remember to travel responsibly. Respect local communities, minimize your environmental impact, and choose accommodations and tour operators that prioritize sustainability.</p>
                
                <h2>Travel Essentials</h2>
                <div class="products-grid">
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80" alt="Travel Backpack">
                        <h4>Anti-Theft Travel Backpack</h4>
                        <p>Durable, water-resistant backpack with USB charging port and hidden pockets.</p>
                        <span class="price">$79.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400&q=80" alt="Travel Adapter">
                        <h4>Universal Travel Adapter</h4>
                        <p>All-in-one adapter compatible with outlets in 150+ countries.</p>
                        <span class="price">$24.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1526512340740-9217d0159da9?w=400&q=80" alt="Travel Organizer">
                        <h4>Packing Cube Set</h4>
                        <p>5-piece compression packing cubes to maximize luggage space.</p>
                        <span class="price">$32.99</span>
                    </div>
                </div>
                
                <h3>Final Thoughts</h3>
                <p>These hidden gems offer unforgettable experiences without the tourist crowds. Whether you're seeking adventure, relaxation, or cultural immersion, these destinations provide the perfect backdrop for creating lasting memories. Start planning your 2025 adventure today!</p>
            </div>
        `
    },
    {
        id: 5,
        title: "Artisan Coffee Guide: From Bean to Perfect Cup",
        category: "food",
        date: "August 5, 2025",
        author: "Maria Rodriguez",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
        excerpt: "Elevate your coffee experience with our comprehensive guide. Learn about different brewing methods, bean origins, and how to craft café-quality drinks at home.",
        content: `
            <div class="article-detail">
                <p>Coffee is more than just a morning ritual—it's an art form. Whether you're a coffee enthusiast or just beginning your journey into specialty coffee, this guide will help you understand and appreciate the complexities of this beloved beverage.</p>
                
                <img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80" alt="Coffee Beans" class="content-image">
                
                <h3>Understanding Coffee Beans</h3>
                <p>The foundation of great coffee starts with quality beans. The two main species are Arabica and Robusta. Arabica beans are known for their smooth, complex flavors and aromatic qualities, while Robusta beans have a stronger, more bitter taste with higher caffeine content.</p>
                
                <p><strong>Single Origin vs. Blends</strong><br>Single-origin coffees come from one specific region and offer unique flavor profiles that reflect their terroir. Blends combine beans from different regions to create balanced, consistent flavors throughout the year.</p>
                
                <h3>Popular Brewing Methods</h3>
                <p><strong>Pour Over</strong><br>This method gives you complete control over the brewing process. It produces a clean, flavorful cup that highlights the coffee's natural characteristics. Popular pour-over devices include the V60, Chemex, and Kalita Wave.</p>
                
                <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80" alt="Pour Over Coffee" class="content-image">
                
                <p><strong>French Press</strong><br>The French press creates a full-bodied, rich coffee with more oils and sediment than filtered methods. It's perfect for those who enjoy a heavier mouthfeel and robust flavors.</p>
                
                <p><strong>Espresso</strong><br>Espresso forms the base of many popular coffee drinks like lattes, cappuccinos, and americanos. It requires specialized equipment but produces intense, concentrated coffee with a beautiful crema on top.</p>
                
                <h3>The Perfect Brew</h3>
                <p>Regardless of your brewing method, follow these key principles:<br>
                - Use freshly roasted beans (within 2-4 weeks of roast date)<br>
                - Grind just before brewing<br>
                - Use filtered water heated to 195-205°F (90-96°C)<br>
                - Maintain proper coffee-to-water ratio (typically 1:16)<br>
                - Clean your equipment regularly</p>
                
                <img src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80" alt="Coffee Brewing" class="content-image">
                
                <h2>Coffee Equipment Recommendations</h2>
                <div class="products-grid">
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&q=80" alt="Coffee Grinder">
                        <h4>Burr Coffee Grinder</h4>
                        <p>Precision grinding with 40 settings for perfect consistency.</p>
                        <span class="price">$129.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80" alt="Pour Over Set">
                        <h4>Glass Pour Over Set</h4>
                        <p>Elegant Chemex-style carafe with reusable stainless steel filter.</p>
                        <span class="price">$54.99</span>
                    </div>
                    <div class="product-card">
                        <img src="https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400&q=80" alt="Gooseneck Kettle">
                        <h4>Electric Gooseneck Kettle</h4>
                        <p>Variable temperature control and precision pour spout.</p>
                        <span class="price">$89.99</span>
                    </div>
                </div>
                
                <h3>Exploring Flavor Notes</h3>
                <p>Coffee can exhibit a wide range of flavors—from fruity and floral to chocolatey and nutty. These flavors develop during roasting and are influenced by the bean's origin, processing method, and roast level. Experiment with different origins and roast levels to discover your preferences.</p>
                
                <p>Remember, the best coffee is the one you enjoy most. Don't be afraid to experiment with different beans, brewing methods, and recipes until you find your perfect cup.</p>
            </div>
        `
    }
];

// Make articlesData available globally
window.articlesData = articlesData;

