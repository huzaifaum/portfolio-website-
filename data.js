// Saara content yahan hai: text, prices ya projects badalne hon to sirf yeh file edit karein.
const WA='923132667528';
const projects=[
['Al Naboodah Construction','https://www.alnaboodahconstruction.com/','business','Construction'],
['Your Social Climbers','https://yoursocialclimbers.com/','business','Digital Agency'],
['Rocco Forte Hotels','https://www.roccofortehotels.com/','business','Hospitality'],
['Blenheim Palace Water','https://blenheimpalacewater.com/','business','Water Brand'],
['Boohoo','https://www.boohoo.com/','ecommerce','Fashion E-Commerce'],
['Pretty Little Thing','https://www.prettylittlething.com/','ecommerce','Fashion E-Commerce'],
['Nayam Sleep','https://nayamsleep.com/','ecommerce','E-Commerce'],
['Imperium Engineering','https://imperiumengineering.co.uk/','business','Engineering'],
['Sekkoya','https://sekkoya.co.uk/','ecommerce','E-Commerce'],
['Citi Terrace','https://cititerrace.co.uk/','business','Business'],
['Fenwick','https://fenwick.co.uk/','ecommerce','Retail'],
['Ultimate Provence','https://www.ultimateprovence.com/','business','Hospitality'],
['Browns Fashion','https://brownsfashion.com/?country=PK','ecommerce','Fashion'],
['Lilibets Restaurant','https://www.lilibetsrestaurant.com/','business','Restaurant'],
['Izza Builders','https://izzabuilders.com/','business','Construction'],
['Fixora Official','https://fixoraofficial.com/','ecommerce','E-Commerce'],
['Mian Cloth','https://miancloth.com/','ecommerce','Fashion'],
['Qarisab','https://qarisab.com/','ecommerce','E-Commerce'],
['Banana Fragrances','https://bananafragrances.com/','ecommerce','Fragrance'],
['Fsociety','https://fsociety.pk/','ecommerce','E-Commerce'],
['Elodora','https://www.elodora.pk/','ecommerce','Fashion'],
['Digicls','https://digicls.com/','technology','Technology'],
['Batterij Plan Nederland','https://batterijplannederland.nl/','technology','Energy Technology'],
['Datanox','https://datanox.io/','technology','Technology'],
['Digiwebrix Property','https://property.digiwebrix.com/','technology','Property Technology'],
['Nour House','https://nour-house.fi/','business','Business'],
['The White Company','https://www.thewhitecompany.com/uk/','ecommerce','Retail'],
['Nureh','https://nureh.pk/','ecommerce','Fashion'],
['Sokamal','https://www.sokamal.com/','ecommerce','E-Commerce'],
['Equator Stores','https://equatorstores.com/','ecommerce','Retail'],
['Tezz','https://www.tezz.com.pk/','ecommerce','E-Commerce'],
['Binanwar Kurti','https://binanwarkurti.com/','ecommerce','Fashion'],
['Planet Junior','https://planetjunior.pk/','ecommerce','Kids Store'],
['Borjan','https://www.borjan.com.pk/','ecommerce','Fashion'],
['Perfume Parlour','https://perfume-parlour.pk/','ecommerce','Fragrance'],
['Cousins Foods','https://cousinsfoods.com/','ecommerce','Food'],
['Lawyers Public Services','https://lawyerspublicservices.com/','business','Legal Services'],
['Batterij Lease Plan','https://www.batterijleaseplan.nl/index.php','technology','Energy Technology'],
['Find Real Estate','https://findrealestate.com/','business','Real Estate'],
['Toy Lover','https://toylover.pk/','ecommerce','E-Commerce'],
['RSSSLT','https://rssslt.mysellauth.com/','technology','Technology'],
['Test and Tag Australia','https://testandtagaustralia.com.au/','business','Business'],
['Shop Forever','https://shopforever.pk/','ecommerce','E-Commerce'],
['Sun Consulting','https://sunconsulting.pk/','business','Consulting'],
['Kashan Kashif Portfolio','https://kashan148103.github.io/Kashan-Kashif/','technology','Portfolio'],
['Green Store Curtains','https://greenstorecurtains.com','ecommerce','E-Commerce'],
['Luxe in Alabama','https://luxeinalabama.nuvorakitchen.store','ecommerce','E-Commerce'],
['Toyify','http://toyify.pk/','ecommerce','E-Commerce'],
['ZR Gift Shop','https://hu35069769-source.github.io/zr-gift-shop/','ecommerce','Gift Store'],
['Sunset Trading LLC','https://sunsettradinglcc.com/','business','Trading'],
['Nexarome','https://nexarome.com/','ecommerce','Fragrance'],
['Junior World','https://juniorworld.pk/','ecommerce','Kids Store'],
['Intarcia Life Sciences','https://intarcialifesciences.com/','business','Healthcare'],
['Pentax Surgical','https://pentaxsurgical.com/','business','Medical Instruments']
];
const skills=[['HTML5 / CSS3',95],['JavaScript',92],['React.js',90],['Node.js',88],['PHP & Laravel',90],['WordPress',94]];
const chips=['TypeScript','Angular','.NET Core','SQL Server','MySQL','MongoDB','Tailwind CSS','Bootstrap','Elementor','WooCommerce'];
const faqs=[
['What is your development process?','I start with discovery to understand your goals, then design the solution, build it with clean code, test thoroughly and deliver a polished product — keeping you updated at every stage.'],
['How long does a project take?','A simple business website can take 2–4 weeks, while a complex e-commerce store or custom application may take 6–12 weeks. I give you a timeline once I understand your requirements.'],
['Do you offer maintenance and support?','Yes. I offer ongoing maintenance, updates and support packages so your website stays secure, fast and up to date after launch.'],
['What technologies do you work with?','HTML5, CSS3, JavaScript, React.js, Node.js, PHP & Laravel, WordPress and more. I choose the right technology for your project.'],
['How much does a project cost?','Costs depend on complexity. Check the pricing plans above or contact me for a transparent custom quote.'],
['Can you redesign an existing website?','Absolutely. I can refresh your current website with a modern design, better performance, improved UX and an updated technology stack.']];
const plans=[['Basic Website','15,000',0,['5 pages website','Fully responsive','Contact form','Basic SEO','1 month support']],['Standard Website','25,000',1,['8 pages website','Fully responsive','CMS integration','Advanced SEO','3 months support']],['Pro Website','30,000',0,['12+ pages website','Fully responsive','Full CMS integration','Performance optimized','6 months support']],['E-Commerce Website','35,000',0,['Full e-commerce store','Payment gateway','Product management','Order tracking','6 months support']]];
const proc=[['fa-magnifying-glass','Discover','Understanding goals, audience, and project requirements.'],['fa-lightbulb','Ideate','Planning, wireframing, and creating the right concept.'],['fa-pen','Design','Crafting clean visual design with a focus on user experience.'],['fa-code','Develop','Building fast, responsive, and high-performing websites.'],['fa-paper-plane','Deliver','Testing, optimizing, and launching with perfection.']];
const services=[["Web Development", "Custom, fast and responsive websites with HTML, CSS, JavaScript and modern frameworks."], ["WordPress", "Custom themes, Elementor builds and WooCommerce stores you can manage yourself."], ["E-Commerce Stores", "Online stores with payment gateways, product management and order tracking."], ["Laravel & PHP Apps", "Secure MVC applications, admin panels and REST APIs for your business."], ["React Frontend", "Component-driven interfaces with React, hooks and clean state handling."], ["UI Design", "Clean layouts and graphics that look sharp and stay consistent on every screen."]];
const education=[["ACCP Prime 2.0", "Aptech North Nazimabad", "2021 – 2024"], ["Intermediate (Pre-Engineering)", "Jinnah Govt College", "2020 – 2021"], ["Matriculation (Bio Science)", "Govt Boys School", "2018 – 2019"]];
const experience=[["CMS Developer", "Digital Cloud Services", "2026 – Now"], ["Mid-Level Front-End Dev", "Axxenture Technology", "2025 – 2026"], ["Senior Backend Developer", "Al Hayat Embroidery Group", "2023 – 2025"], ["Junior Front-End Dev", "ZTeach Software House", "2022 – 2023"]];