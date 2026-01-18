import logo from '../more_logo.png';

const navCategories = [
    {
        title: "Restaurants",
        items: [
            { label: "🏨 Hotels", link: "#hotels" },
            { label: "🍲 Cuisines", link: "#cuisines" },
            { label: "🍔 Fast Foods", link: "#fastfood" },
            { label: "☕ Coffee Shops", link: "#coffee" },
            { label: "🍽️ Fine Dining", link: "#finedining" },
            { label: "🥐 Bakery Shops", link: "#bakery" }
        ]
    },
    {
        title: "Properties",
        items: [
            { label: "🏠 Residential", link: "#residential" },
            { label: "🏢 Commercial", link: "#commercial" },
            { label: "⛰️ Land", link: "#land" },
            { label: "🏘️ Rentals", link: "#rentals" },
            { label: "🚜 Agricultural", link: "#agricultural" },
            { label: "🏭 Industrial", link: "#industrial" }
        ]
    },
    {
        title: "Health",
        items: [
            { label: "👨‍⚕️ Doctors", link: "#doctors" },
            { label: "🦷 Dentists", link: "#dentists" },
            { label: "💊 Pharmacies", link: "#pharmacies" },
            { label: "🏥 Hospitals", link: "#hospitals" },
            { label: "⚕️ Clinics", link: "#clinics" },
            { label: "🌡️ Rehabilitation center", link: "#rehab" },
            { label: "🗣️ Counselling and therapy", link: "#therapy" },
            { label: "🧠 Psychiatry", link: "#psychiatry" },
            { label: "🍏 Nutrition", link: "#nutrition" },
            { label: "🏋️ Fitness", link: "#fitness" },
            { label: "🧘 Holistic health i.e yoga", link: "#holistic" },
            { label: "🌿 Traditional medicine", link: "#traditional" },
            { label: "📖 Health education", link: "#education" },
            { label: "🛡️ Health policy", link: "#policy" },
            { label: "📝 Health insurance", link: "#insurance" }
        ]
    },
    {
        title: "Learning & Institutions",
        items: [
            { label: "🏛️ Colleges", link: "#colleges" },
            { label: "🎓 University", link: "#university" },
            { label: "📚 Tuition centers", link: "#tuition" },
            { label: "☪️ Madrasa", link: "#madrasa" },
            { label: "🎒 Primary school", link: "#primary" },
            { label: "🏫 Secondary schools", link: "#secondary" },
            { label: "🇬🇧 IGCE/British, systems curriculum", link: "#igce" },
            { label: "📝 Junior secondary school", link: "#junior" },
            { label: "🌐 International school", link: "#international" }
        ]
    },
    {
        title: "+",
        style: {}, // No bold style for this one
        items: [
            { label: "🚗 Auto", link: "#auto" },
            { label: "💎 Brands", link: "#brands" },
            { label: "🛍️ Malls", link: "#malls" },
            { label: "🏪 Stores", link: "#stores" },
            { label: "⚙️ Services", link: "#services" },
            { label: "🌸 Beauty & Spa", link: "#beauty" },
            { label: "🏭 INDUSTRIES", link: "#industries" }
        ]
    }
];

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="navbar-container">
                <div className="navbar-left">
                    <a href="/" className="logo">
                        <img src={logo} alt="More.co.ke" style={{ height: '40px' }} />
                    </a>
                </div>

                <div className="navbar-center">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Search businesses, services or products..."
                        />
                        <button className="search-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="navbar-right">
                    <div className="nav-links">
                        {navCategories.map((category, index) => (
                            <div className="more-dropdown-container" key={index}>
                                <span className="more-link" style={category.style || { fontWeight: '600' }}>
                                    {category.title}
                                </span>
                                <div className="more-dropdown-content">
                                    {category.items.map((item, itemIndex) => (
                                        <a href={item.link} key={itemIndex}>
                                            {item.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="auth-buttons">
                    <button className="btn btn-outline">Sign In</button>
                    <button className="btn btn-primary">Create Business</button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
