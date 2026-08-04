"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const COUNTRIES = [
    { code: "AF", flag: "🇦🇫", name: "Afghanistan" },
    { code: "AL", flag: "🇦🇱", name: "Albania" },
    { code: "DZ", flag: "🇩🇿", name: "Algeria" },
    { code: "AD", flag: "🇦🇩", name: "Andorra" },
    { code: "AO", flag: "🇦🇴", name: "Angola" },
    { code: "AG", flag: "🇦🇬", name: "Antigua and Barbuda" },
    { code: "AR", flag: "🇦🇷", name: "Argentina" },
    { code: "AM", flag: "🇦🇲", name: "Armenia" },
    { code: "AU", flag: "🇦🇺", name: "Australia" },
    { code: "AT", flag: "🇦🇹", name: "Austria" },
    { code: "AZ", flag: "🇦🇿", name: "Azerbaijan" },
    { code: "BS", flag: "🇧🇸", name: "Bahamas" },
    { code: "BH", flag: "🇧🇭", name: "Bahrain" },
    { code: "BD", flag: "🇧🇩", name: "Bangladesh" },
    { code: "BB", flag: "🇧🇧", name: "Barbados" },
    { code: "BY", flag: "🇧🇾", name: "Belarus" },
    { code: "BE", flag: "🇧🇪", name: "Belgium" },
    { code: "BZ", flag: "🇧🇿", name: "Belize" },
    { code: "BJ", flag: "🇧🇯", name: "Benin" },
    { code: "BT", flag: "🇧🇹", name: "Bhutan" },
    { code: "BO", flag: "🇧🇴", name: "Bolivia" },
    { code: "BA", flag: "🇧🇦", name: "Bosnia and Herzegovina" },
    { code: "BW", flag: "🇧🇼", name: "Botswana" },
    { code: "BR", flag: "🇧🇷", name: "Brazil" },
    { code: "BN", flag: "🇧🇳", name: "Brunei" },
    { code: "BG", flag: "🇧🇬", name: "Bulgaria" },
    { code: "BF", flag: "🇧🇫", name: "Burkina Faso" },
    { code: "BI", flag: "🇧🇮", name: "Burundi" },
    { code: "CV", flag: "🇨🇻", name: "Cabo Verde" },
    { code: "KH", flag: "🇰🇭", name: "Cambodia" },
    { code: "CM", flag: "🇨🇲", name: "Cameroon" },
    { code: "CA", flag: "🇨🇦", name: "Canada" },
    { code: "CF", flag: "🇨🇫", name: "Central African Republic" },
    { code: "TD", flag: "🇹🇩", name: "Chad" },
    { code: "CL", flag: "🇨🇱", name: "Chile" },
    { code: "CN", flag: "🇨🇳", name: "China" },
    { code: "CO", flag: "🇨🇴", name: "Colombia" },
    { code: "KM", flag: "🇰🇲", name: "Comoros" },
    { code: "CG", flag: "🇨🇬", name: "Congo (Republic of the)" },
    { code: "CD", flag: "🇨🇩", name: "Congo (DRC)" },
    { code: "CR", flag: "🇨🇷", name: "Costa Rica" },
    { code: "CI", flag: "🇨🇮", name: "Côte d'Ivoire" },
    { code: "HR", flag: "🇭🇷", name: "Croatia" },
    { code: "CU", flag: "🇨🇺", name: "Cuba" },
    { code: "CY", flag: "🇨🇾", name: "Cyprus" },
    { code: "CZ", flag: "🇨🇿", name: "Czechia" },
    { code: "DK", flag: "🇩🇰", name: "Denmark" },
    { code: "DJ", flag: "🇩🇯", name: "Djibouti" },
    { code: "DM", flag: "🇩🇲", name: "Dominica" },
    { code: "DO", flag: "🇩🇴", name: "Dominican Republic" },
    { code: "EC", flag: "🇪🇨", name: "Ecuador" },
    { code: "EG", flag: "🇪🇬", name: "Egypt" },
    { code: "SV", flag: "🇸🇻", name: "El Salvador" },
    { code: "GQ", flag: "🇬🇶", name: "Equatorial Guinea" },
    { code: "ER", flag: "🇪🇷", name: "Eritrea" },
    { code: "EE", flag: "🇪🇪", name: "Estonia" },
    { code: "SZ", flag: "🇸🇿", name: "Eswatini" },
    { code: "ET", flag: "🇪🇹", name: "Ethiopia" },
    { code: "FJ", flag: "🇫🇯", name: "Fiji" },
    { code: "FI", flag: "🇫🇮", name: "Finland" },
    { code: "FR", flag: "🇫🇷", name: "France" },
    { code: "GA", flag: "🇬🇦", name: "Gabon" },
    { code: "GM", flag: "🇬🇲", name: "Gambia" },
    { code: "GE", flag: "🇬🇪", name: "Georgia" },
    { code: "DE", flag: "🇩🇪", name: "Germany" },
    { code: "GH", flag: "🇬🇭", name: "Ghana" },
    { code: "GR", flag: "🇬🇷", name: "Greece" },
    { code: "GD", flag: "🇬🇩", name: "Grenada" },
    { code: "GT", flag: "🇬🇹", name: "Guatemala" },
    { code: "GN", flag: "🇬🇳", name: "Guinea" },
    { code: "GW", flag: "🇬🇼", name: "Guinea-Bissau" },
    { code: "GY", flag: "🇬🇾", name: "Guyana" },
    { code: "HT", flag: "🇭🇹", name: "Haiti" },
    { code: "HN", flag: "🇭🇳", name: "Honduras" },
    { code: "HK", flag: "🇭🇰", name: "Hong Kong" },
    { code: "HU", flag: "🇭🇺", name: "Hungary" },
    { code: "IS", flag: "🇮🇸", name: "Iceland" },
    { code: "IN", flag: "🇮🇳", name: "India" },
    { code: "ID", flag: "🇮🇩", name: "Indonesia" },
    { code: "IR", flag: "🇮🇷", name: "Iran" },
    { code: "IQ", flag: "🇮🇶", name: "Iraq" },
    { code: "IE", flag: "🇮🇪", name: "Ireland" },
    { code: "IL", flag: "🇮🇱", name: "Israel" },
    { code: "IT", flag: "🇮🇹", name: "Italy" },
    { code: "JM", flag: "🇯🇲", name: "Jamaica" },
    { code: "JP", flag: "🇯🇵", name: "Japan" },
    { code: "JO", flag: "🇯🇴", name: "Jordan" },
    { code: "KZ", flag: "🇰🇿", name: "Kazakhstan" },
    { code: "KE", flag: "🇰🇪", name: "Kenya" },
    { code: "KI", flag: "🇰🇮", name: "Kiribati" },
    { code: "KP", flag: "🇰🇵", name: "North Korea" },
    { code: "KR", flag: "🇰🇷", name: "South Korea" },
    { code: "KW", flag: "🇰🇼", name: "Kuwait" },
    { code: "KG", flag: "🇰🇬", name: "Kyrgyzstan" },
    { code: "LA", flag: "🇱🇦", name: "Laos" },
    { code: "LV", flag: "🇱🇻", name: "Latvia" },
    { code: "LB", flag: "🇱🇧", name: "Lebanon" },
    { code: "LS", flag: "🇱🇸", name: "Lesotho" },
    { code: "LR", flag: "🇱🇷", name: "Liberia" },
    { code: "LY", flag: "🇱🇾", name: "Libya" },
    { code: "LI", flag: "🇱🇮", name: "Liechtenstein" },
    { code: "LT", flag: "🇱🇹", name: "Lithuania" },
    { code: "LU", flag: "🇱🇺", name: "Luxembourg" },
    { code: "MG", flag: "🇲🇬", name: "Madagascar" },
    { code: "MW", flag: "🇲🇼", name: "Malawi" },
    { code: "MY", flag: "🇲🇾", name: "Malaysia" },
    { code: "MV", flag: "🇲🇻", name: "Maldives" },
    { code: "ML", flag: "🇲🇱", name: "Mali" },
    { code: "MT", flag: "🇲🇹", name: "Malta" },
    { code: "MH", flag: "🇲🇭", name: "Marshall Islands" },
    { code: "MR", flag: "🇲🇷", name: "Mauritania" },
    { code: "MU", flag: "🇲🇺", name: "Mauritius" },
    { code: "MX", flag: "🇲🇽", name: "Mexico" },
    { code: "FM", flag: "🇫🇲", name: "Micronesia" },
    { code: "MD", flag: "🇲🇩", name: "Moldova" },
    { code: "MC", flag: "🇲🇨", name: "Monaco" },
    { code: "MN", flag: "🇲🇳", name: "Mongolia" },
    { code: "ME", flag: "🇲🇪", name: "Montenegro" },
    { code: "MA", flag: "🇲🇦", name: "Morocco" },
    { code: "MZ", flag: "🇲🇿", name: "Mozambique" },
    { code: "MM", flag: "🇲🇲", name: "Myanmar" },
    { code: "NA", flag: "🇳🇦", name: "Namibia" },
    { code: "NR", flag: "🇳🇷", name: "Nauru" },
    { code: "NP", flag: "🇳🇵", name: "Nepal" },
    { code: "NL", flag: "🇳🇱", name: "Netherlands" },
    { code: "NZ", flag: "🇳🇿", name: "New Zealand" },
    { code: "NI", flag: "🇳🇮", name: "Nicaragua" },
    { code: "NE", flag: "🇳🇪", name: "Niger" },
    { code: "NG", flag: "🇳🇬", name: "Nigeria" },
    { code: "MK", flag: "🇲🇰", name: "North Macedonia" },
    { code: "NO", flag: "🇳🇴", name: "Norway" },
    { code: "OM", flag: "🇴🇲", name: "Oman" },
    { code: "PK", flag: "🇵🇰", name: "Pakistan" },
    { code: "PW", flag: "🇵🇼", name: "Palau" },
    { code: "PS", flag: "🇵🇸", name: "Palestine" },
    { code: "PA", flag: "🇵🇦", name: "Panama" },
    { code: "PG", flag: "🇵🇬", name: "Papua New Guinea" },
    { code: "PY", flag: "🇵🇾", name: "Paraguay" },
    { code: "PE", flag: "🇵🇪", name: "Peru" },
    { code: "PH", flag: "🇵🇭", name: "Philippines" },
    { code: "PL", flag: "🇵🇱", name: "Poland" },
    { code: "PT", flag: "🇵🇹", name: "Portugal" },
    { code: "QA", flag: "🇶🇦", name: "Qatar" },
    { code: "RO", flag: "🇷🇴", name: "Romania" },
    { code: "RU", flag: "🇷🇺", name: "Russia" },
    { code: "RW", flag: "🇷🇼", name: "Rwanda" },
    { code: "KN", flag: "🇰🇳", name: "Saint Kitts and Nevis" },
    { code: "LC", flag: "🇱🇨", name: "Saint Lucia" },
    { code: "VC", flag: "🇻🇨", name: "Saint Vincent and the Grenadines" },
    { code: "WS", flag: "🇼🇸", name: "Samoa" },
    { code: "SM", flag: "🇸🇲", name: "San Marino" },
    { code: "ST", flag: "🇸🇹", name: "São Tomé and Príncipe" },
    { code: "SA", flag: "🇸🇦", name: "Saudi Arabia" },
    { code: "SN", flag: "🇸🇳", name: "Senegal" },
    { code: "RS", flag: "🇷🇸", name: "Serbia" },
    { code: "SC", flag: "🇸🇨", name: "Seychelles" },
    { code: "SL", flag: "🇸🇱", name: "Sierra Leone" },
    { code: "SG", flag: "🇸🇬", name: "Singapore" },
    { code: "SK", flag: "🇸🇰", name: "Slovakia" },
    { code: "SI", flag: "🇸🇮", name: "Slovenia" },
    { code: "SB", flag: "🇸🇧", name: "Solomon Islands" },
    { code: "SO", flag: "🇸🇴", name: "Somalia" },
    { code: "ZA", flag: "🇿🇦", name: "South Africa" },
    { code: "SS", flag: "🇸🇸", name: "South Sudan" },
    { code: "ES", flag: "🇪🇸", name: "Spain" },
    { code: "LK", flag: "🇱🇰", name: "Sri Lanka" },
    { code: "SD", flag: "🇸🇩", name: "Sudan" },
    { code: "SR", flag: "🇸🇷", name: "Suriname" },
    { code: "SE", flag: "🇸🇪", name: "Sweden" },
    { code: "CH", flag: "🇨🇭", name: "Switzerland" },
    { code: "SY", flag: "🇸🇾", name: "Syria" },
    { code: "TW", flag: "🇹🇼", name: "Taiwan" },
    { code: "TJ", flag: "🇹🇯", name: "Tajikistan" },
    { code: "TZ", flag: "🇹🇿", name: "Tanzania" },
    { code: "TH", flag: "🇹🇭", name: "Thailand" },
    { code: "TL", flag: "🇹🇱", name: "Timor-Leste" },
    { code: "TG", flag: "🇹🇬", name: "Togo" },
    { code: "TO", flag: "🇹🇴", name: "Tonga" },
    { code: "TT", flag: "🇹🇹", name: "Trinidad and Tobago" },
    { code: "TN", flag: "🇹🇳", name: "Tunisia" },
    { code: "TR", flag: "🇹🇷", name: "Turkey" },
    { code: "TM", flag: "🇹🇲", name: "Turkmenistan" },
    { code: "TV", flag: "🇹🇻", name: "Tuvalu" },
    { code: "UG", flag: "🇺🇬", name: "Uganda" },
    { code: "UA", flag: "🇺🇦", name: "Ukraine" },
    { code: "AE", flag: "🇦🇪", name: "United Arab Emirates" },
    { code: "GB", flag: "🇬🇧", name: "United Kingdom" },
    { code: "US", flag: "🇺🇸", name: "United States" },
    { code: "UY", flag: "🇺🇾", name: "Uruguay" },
    { code: "UZ", flag: "🇺🇿", name: "Uzbekistan" },
    { code: "VU", flag: "🇻🇺", name: "Vanuatu" },
    { code: "VA", flag: "🇻🇦", name: "Vatican City" },
    { code: "VE", flag: "🇻🇪", name: "Venezuela" },
    { code: "VN", flag: "🇻🇳", name: "Vietnam" },
    { code: "YE", flag: "🇾🇪", name: "Yemen" },
    { code: "ZM", flag: "🇿🇲", name: "Zambia" },
    { code: "ZW", flag: "🇿🇼", name: "Zimbabwe" },
];


const BUSINESS_TYPES = [
    "Trading firm",
    "Fintech",
    "Payments",
    "Bank",
    "Web3",
    "Startup",
    "Investment firm",
    "Other",
];

export default function KYCForm() {
    const router = useRouter();
    const [userType, setUserType] = useState<"individual" | "juridical">(
        "individual"
    );
    const [loading, setLoading] = useState(false);

    // Individual Person fields
    const [ipData, setIpData] = useState({
        name: "",
        surname: "",
        mobileNumber: "",
        dateOfBirth: "",
        country: "",
        eMail: "",
        password: "",
    });

    // Juridical Person fields
    const [jpData, setJpData] = useState({
        companyName: "",
        cID: "",
        companyCountry: "",
        ownerName: "",
        ownerSurname: "",
        ownerDateOfBirth: "",
        businessType: "",
        dateOfRegistration: "",
        eMail: "",
    });

    const handleIPChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setIpData((prev) => ({ ...prev, [name]: value }));
    };

    const handleJPChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setJpData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            router.push("/kyc/verifying");
        }, 500);
    };

    const isIPValid =
        userType === "individual" &&
        ipData.name &&
        ipData.surname &&
        ipData.mobileNumber &&
        ipData.dateOfBirth &&
        ipData.country &&
        ipData.eMail &&
        ipData.password;

    const isJPValid =
        userType === "juridical" &&
        jpData.companyName &&
        jpData.cID &&
        jpData.companyCountry &&
        jpData.ownerName &&
        jpData.ownerSurname &&
        jpData.ownerDateOfBirth &&
        jpData.businessType &&
        jpData.dateOfRegistration &&
        jpData.eMail;

    const isFormValid = userType === "individual" ? isIPValid : isJPValid;

    return (
        <section className="relative border-y border-white/5 bg-ink-900/40 py-32">
            <div className="mx-auto max-w-2xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-2xl border border-white/[0.06] bg-ink-950 p-8 lg:p-12"
                >
                    {/* User Type Toggle */}
                    <div className="mb-10">
                        <label className="mb-4 block font-mono text-xs uppercase tracking-wider text-white/60">
                            Verification type
                        </label>
                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => setUserType("individual")}
                                className={`flex-1 rounded-lg px-4 py-3 font-mono text-sm uppercase tracking-wider transition ${userType === "individual"
                                    ? "bg-accent text-white"
                                    : "border border-white/10 text-white/60 hover:bg-white/5"
                                    }`}
                            >
                                Individual Person
                            </button>
                            <button
                                type="button"
                                onClick={() => setUserType("juridical")}
                                className={`flex-1 rounded-lg px-4 py-3 font-mono text-sm uppercase tracking-wider transition ${userType === "juridical"
                                    ? "bg-accent text-white"
                                    : "border border-white/10 text-white/60 hover:bg-white/5"
                                    }`}
                            >
                                Juridical Person
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* INDIVIDUAL PERSON FORM */}
                        {userType === "individual" && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <h3 className="text-lg font-medium text-white mb-6">
                                    Personal Information
                                </h3>

                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={ipData.name}
                                            onChange={handleIPChange}
                                            placeholder="Jane"
                                            required
                                            className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                            Surname
                                        </label>
                                        <input
                                            type="text"
                                            name="surname"
                                            value={ipData.surname}
                                            onChange={handleIPChange}
                                            placeholder="Doe"
                                            required
                                            className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="eMail"
                                        value={ipData.eMail}
                                        onChange={handleIPChange}
                                        placeholder="jane@company.com"
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Mobile Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="mobileNumber"
                                        value={ipData.mobileNumber}
                                        onChange={handleIPChange}
                                        placeholder="+1 (555) 123-4567"
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Date of Birth
                                    </label>
                                    <input
                                        type="date"
                                        name="dateOfBirth"
                                        value={ipData.dateOfBirth}
                                        onChange={handleIPChange}
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Country
                                    </label>
                                    <select
                                        name="country"
                                        value={ipData.country}
                                        onChange={handleIPChange}
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    >
                                        <option value="" className="bg-ink-950">
                                            Select a country
                                        </option>
                                        {COUNTRIES.map((c) => (
                                            <option key={c.code} value={c.name} className="bg-ink-950">
                                                {c.flag} {c.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={ipData.password}
                                        onChange={handleIPChange}
                                        placeholder="••••••••"
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {/* JURIDICAL PERSON FORM */}
                        {userType === "juridical" && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <h3 className="text-lg font-medium text-white mb-6">
                                    Company Information
                                </h3>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Company Name
                                    </label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        value={jpData.companyName}
                                        onChange={handleJPChange}
                                        placeholder="Acme Inc."
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    />
                                </div>

                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                            Company ID / Registration Number
                                        </label>
                                        <input
                                            type="text"
                                            name="cID"
                                            value={jpData.cID}
                                            onChange={handleJPChange}
                                            placeholder="12345678"
                                            required
                                            className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                            Company Country
                                        </label>
                                        <select
                                            name="companyCountry"
                                            value={jpData.companyCountry}
                                            onChange={handleJPChange}
                                            required
                                            className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                        >
                                            <option value="" className="bg-ink-950">
                                                Select a country
                                            </option>
                                            {COUNTRIES.map((c) => (
                                                <option key={c.code} value={c.name} className="bg-ink-950">
                                                    {c.flag} {c.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Business Type
                                    </label>
                                    <select
                                        name="businessType"
                                        value={jpData.businessType}
                                        onChange={handleJPChange}
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    >
                                        <option value="" className="bg-ink-950">
                                            Select business type
                                        </option>
                                        {BUSINESS_TYPES.map((t) => (
                                            <option key={t} value={t} className="bg-ink-950">
                                                {t}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Date of Registration
                                    </label>
                                    <input
                                        type="date"
                                        name="dateOfRegistration"
                                        value={jpData.dateOfRegistration}
                                        onChange={handleJPChange}
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    />
                                </div>

                                <div className="border-t border-white/10 pt-6 mt-6">
                                    <h4 className="text-lg font-medium text-white mb-6">
                                        Beneficial Owner Details
                                    </h4>

                                    <div className="grid gap-6 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                                Owner Name
                                            </label>
                                            <input
                                                type="text"
                                                name="ownerName"
                                                value={jpData.ownerName}
                                                onChange={handleJPChange}
                                                placeholder="John"
                                                required
                                                className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                                Owner Surname
                                            </label>
                                            <input
                                                type="text"
                                                name="ownerSurname"
                                                value={jpData.ownerSurname}
                                                onChange={handleJPChange}
                                                placeholder="Doe"
                                                required
                                                className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-6">
                                        <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                            Owner Date of Birth
                                        </label>
                                        <input
                                            type="date"
                                            name="ownerDateOfBirth"
                                            value={jpData.ownerDateOfBirth}
                                            onChange={handleJPChange}
                                            required
                                            className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/60">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="eMail"
                                        value={jpData.eMail}
                                        onChange={handleJPChange}
                                        placeholder="contact@company.com"
                                        required
                                        className="w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-white/30 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={!isFormValid || loading}
                            className="group relative mt-8 w-full overflow-hidden rounded-md bg-white px-6 py-3.5 text-sm font-medium text-ink-950 transition hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            Continue to verification
                            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                        </button>
                    </form>

                    <p className="mt-8 text-center text-xs text-white/40">
                        Your information is encrypted and verified securely via Egofy.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}