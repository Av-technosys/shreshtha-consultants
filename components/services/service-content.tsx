import type { ReactNode } from "react";
import { imageUrl } from "@/lib/image-url";
export type ServiceDeliverable = {
    title: string;
    description?: string;
    imageSrc?: string;
    imageLabel?: string;
    tags?: string[];
};
export type ServiceComparison = {
    title: string;
    left: {
        label: string;
        caption: string;
        imageSrc?: string;
        imageLabel?: string;
    };
    right: {
        label: string;
        caption: string;
        imageSrc?: string;
        imageLabel?: string;
    };
};
export type ServiceContent = {
    slug: string;
    name: string;
    heroKicker?: string;
    title: ReactNode;
    description: ReactNode;
    highlights: string[];
    deliverablesTitle: string;
    deliverablesIntro: ReactNode;
    deliverables: ServiceDeliverable[];
    comparisonTitle: string;
    comparisonIntro: ReactNode;
    comparisons: ServiceComparison[];
    aboutTitle: string;
    about: {
        title?: string;
        text: ReactNode;
    }[];
    faqs: {
        question: string;
        answer: ReactNode;
    }[];
    ctaText: string;
    ctaTitle?: ReactNode;
    ctaDescription?: string;
};
export const ELECTRICAL_SERVICE: ServiceContent = {
    slug: "electrical", name: "Electrical",
    title: <>Electrical design that keeps your building&apos;s <span className="text-[#ed2967]">nervous system connected.</span></>,
    description: <p>Electrical drawings form the blueprint of a building&apos;s nervous system, defining how power enters, flows and reaches every space while ensuring safety, reliability and seamless operation. At Shreshtha Consultants, we design comprehensive electrical systems in compliance with the National Building Code of India 2016, IS 732, IS 3043 and relevant IS/IEC standards, delivering coordinated, efficient and execution-ready solutions tailored to each project&apos;s requirements.</p>,
    highlights: [
        "Drawings coordinated with HVAC, plumbing and fire services",
        "BOQs taken directly from the design for accurate tendering",
        "Every sheet reviewed by a senior electrical engineer"
    ],
    deliverablesTitle: "Electrical design deliverables",
    deliverablesIntro: <p>Select a deliverable to see what&apos;s included. Every package is issued in CAD and PDF, ready for tender and construction.</p>,
    deliverables: [
        {
            "title": "Design Basis Report (DBR)",
            "imageSrc": imageUrl("/Services/Electrical/designdel4.png"),
            "description": "Establishes the foundation for the entire electrical design. It outlines the project's electrical requirements, connected load, maximum demand, power supply arrangements, backup provisions and applicable design criteria and codes.",
            "tags": [
                "Load assumptions",
                "Supply & backup",
                "Applicable codes"
            ]
        },
        {
            "title": "Wiring & controlling plans",
            "description": "Detailed electrical layouts showing the location and distribution of lighting fixtures, power sockets, switches and control points across the building. These drawings define electrical connections and switching arrangements for efficient installation and operation.",
            "tags": [
                "Lighting Layouts",
                "Power Distribution",
                "Switching & Controls"
            ],
            "imageSrc": imageUrl("/Services/Electrical/designdel1.png")
        },
        {
            "title": "Conduiting layouts",
            "description": "Detailed routing plans showing electrical conduits, cable pathways and provisions required for electrical installations. These layouts help contractors understand routing requirements and coordinate electrical infrastructure with other building services.",
            "tags": [
                "Conduit Routing",
                "Cable Pathways",
                "Service Coordination"
            ],
            "imageSrc": imageUrl("/Services/Electrical/designdel2.png")
        },
        {
            "title": "Distribution Board & Panel Single Line Diagrams (SLDs)",
            "imageLabel": "Electrical design basis reference",
            "description": "Electrical schematics illustrating the power distribution network from the incoming supply to individual distribution boards and outgoing circuits. These diagrams define panel configurations, circuit distribution, connected loads and protective arrangements.",
            "tags": [
                "Panel Schedules",
                "Circuit Distribution",
                "Load Allocation"
            ],
            "imageSrc": imageUrl("/Services/Electrical/designdel4.png")
        },
        {
            "title": "Earthing & lightning protection",
            "imageSrc": imageUrl("/Services/Electrical/designdel2.png"),
            "imageLabel": "Illustrative electrical layout reference",
            "description": "Design drawings detailing the building's earthing network and lightning protection arrangements to safeguard occupants, electrical equipment and infrastructure. These include earthing layouts, cable trenches, earthing connections and lightning protection provisions.",
            "tags": [
                "Earthing Layouts",
                "Lightning Protection",
                "Safety Systems"
            ]
        },
        {
            "title": "Electrical BOQ",
            "description": "A detailed quantity schedule of electrical materials and equipment derived from the design drawings. It provides a structured breakdown of electrical requirements to support accurate cost estimation, procurement and contractor tendering.",
            "tags": [
                "Material Quantities",
                "Equipment Schedule",
                "Cost Estimation"
            ],
            "imageSrc": imageUrl("/Services/Electrical/designdel3.png")
        }
    ],
    comparisonTitle: "AI Assisted Electrical Design",
    comparisonIntro: <p>Compare a typical conventional workflow with ours, side by side.</p>,
    comparisons: [
    {
        "title": "Drawing turnaround",
        "left": {
            "label": "Conventional consultant",
            "caption": "Manual drafting, long stretched deliveries"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Faster turnaround and executions"
        }
    },
    {
        "title": "BOQ",
        "left": {
            "label": "Conventional consultant",
            "caption": "Frequent mistakes in BOQs"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Accurate BOQs and Quantities"
        }
    },
    {
        "title": "Coordination",
        "left": {
            "label": "Conventional consultant",
            "caption": "Clashes found on site"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Early detection of clashes"
        }
    },
    {
        "title": "Quality",
        "left": {
            "label": "Conventional consultant",
            "caption": "Basic quality drawings"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Detailed quality drawings"
        }
    }
],
    aboutTitle: "Electrical Design Consultants for Smarter, Safer Buildings",
    about: [
        {
            "text": "Shreshtha Consultants provides electrical design for hotels, commercial buildings, retail spaces, institutions and industrial facilities. As experienced MEP consultants, we develop electrical systems that meet applicable codes, coordinate with other services and hold up during construction and operation."
        },
        {
            "text": "Our electrical design process goes beyond basic drawings. We plan the complete electrical infrastructure, from the main LT panel to the final switch socket, and check it against the HVAC, plumbing and fire-fighting layouts. This coordination step catches conflicts on paper rather than on site, which reduces rework and keeps the construction programme on track.",
            "title": "Electrical Design That Works Before the First Cable Is Pulled"
        },
        {
            "text": <>
                <p>We provide detailed engineering documentation to support accurate planning and execution, including:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Load and Demand Planning: Connected load calculations, maximum demand assessments and design basis reports.</li>
                    <li>Lighting and Power Layouts: Detailed electrical layouts, switching arrangements and power distribution planning.</li>
                    <li>Cable and Conduit Routing: Cable sizing, conduit layouts and cable tray coordination.</li>
                    <li>Earthing and Lightning Protection: Engineering calculations and designs based on applicable IS standards.</li>
                    <li>SLDs and BOQs: Single-line diagrams for distribution boards and detailed bills of quantities aligned with design drawings.</li>
                </ul>
            </>,
            "title": "Our Electrical Design Scope and Deliverables"
        },
        {
            "text": "Our electrical designs follow applicable Indian building codes and engineering standards, including NBC 2016, IS 732 for wiring, IS 3043 for earthing, IS/IEC 62305 for lightning protection and ECBC 2017 wherever applicable. Where a project carries its own requirements, such as a hotel operator's technical standards, we incorporate those into the design as well.",
            "title": "Code-Compliant Electrical Design"
        },
        {
            "text": <>
                <p>Every building has unique electrical requirements. We tailor our designs to suit:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Hotels and Resorts: Guest room controls, lighting systems and reliable power distribution.</li>
                    <li>Commercial Offices: Tenant metering, IT infrastructure and flexible electrical provisions.</li>
                    <li>Retail Spaces and Malls: Lighting circuits, emergency systems, signage and POS requirements.</li>
                    <li>Institutions and Factories: Process power, equipment protection and maintenance-friendly layouts.</li>
                </ul>
            </>,
            "title": "Electrical Design for Different Building Types"
        },
        {
            "text": "We use in-house automation to streamline repetitive tasks such as electrical point placement, circuit numbering and quantity extraction. This allows our engineers to focus on critical calculations, technical coordination and drawing verification. The result is faster revisions and more consistent BOQs, with engineering judgment still driving every decision.",
            "title": "AI-Assisted Electrical Design and Automation"
        },
        {
            "text": "",
            "title": "Let's Discuss Your Electrical Design Requirements"
        }
    ],
    faqs: [
        {
            question: "What Does an Electrical Engineer Do?",
            answer: <>
                <p>An electrical engineer designs, develops, tests and maintains electrical systems and equipment. They work across various industries, ensuring that electrical installations are safe, efficient and reliable.</p>
                <p>Their key responsibilities include:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Preparing electrical drawings and technical diagrams.</li>
                    <li>Estimating project costs, materials and timelines.</li>
                    <li>Testing electrical installations and evaluating performance.</li>
                    <li>Ensuring compliance with electrical safety standards.</li>
                    <li>Coordinating with technicians and other project teams.</li>
                    <li>Supervising inspections, maintenance and troubleshooting.</li>
                </ul>
            </>,
        },
        {
            question: "What Is the Difference Between Electrical and Electronics Engineering?",
            answer: <>
                <p>Electrical engineering focuses on large-scale power generation, transmission and distribution, including equipment such as motors, transformers and high-voltage systems.</p>
                <p>Electronics engineering deals with smaller electronic circuits and devices, including transistors, microchips, smartphones and communication systems.</p>
                <div role="region" aria-label="Electrical and electronics engineering comparison" tabIndex={0} className="overflow-x-auto rounded-xl border border-[#e3e0d8] focus-visible:outline-2 focus-visible:outline-[#ed2967]">
                    <table className="w-full min-w-[580px] border-collapse text-left text-[14px] leading-[1.7]">
                        <thead className="bg-[#f7f6f2] text-[#101418]">
                            <tr><th scope="col" className="px-4 py-3">Basis</th><th scope="col" className="px-4 py-3">Electrical Engineering</th><th scope="col" className="px-4 py-3">Electronics Engineering</th></tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-[#e3e0d8]"><th scope="row" className="px-4 py-3 font-semibold">Scale</th><td className="px-4 py-3">Large-scale power systems</td><td className="px-4 py-3">Small-scale electronic circuits</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><th scope="row" className="px-4 py-3 font-semibold">Focus</th><td className="px-4 py-3">Generation and distribution of electricity</td><td className="px-4 py-3">Design of electronic devices</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><th scope="row" className="px-4 py-3 font-semibold">Examples</th><td className="px-4 py-3">Transformers, motors and power grids</td><td className="px-4 py-3">Chips, circuit boards and sensors</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><th scope="row" className="px-4 py-3 font-semibold">Career Roles</th><td className="px-4 py-3">Power and Substation Engineer</td><td className="px-4 py-3">Embedded and VLSI Engineer</td></tr>
                        </tbody>
                    </table>
                </div>
            </>,
        },
        {
            question: "What Is Power Factor, and Why Is It Important in Electrical Systems?",
            answer: <>
                <p>Power factor measures how efficiently electrical power is being used. It is the ratio of real power (kW) to apparent power (kVA), with values ranging from 0 to 1.</p>
                <p>A power factor closer to 1 indicates better electrical efficiency. A low power factor can result in:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Higher current consumption for the same useful power.</li>
                    <li>Increased energy losses in electrical cables.</li>
                    <li>The need for larger electrical equipment.</li>
                    <li>Additional charges or penalties from electricity utilities.</li>
                </ul>
                <p>Maintaining a good power factor helps improve electrical efficiency and reduce operating costs.</p>
            </>,
        },
        {
            question: "What Do MEP Services Include in High-Rise Buildings?",
            answer: <>
                <p>MEP stands for Mechanical, Electrical and Plumbing. These services form the essential infrastructure of a building, ensuring proper ventilation, electricity, water supply and safety.</p>
                <p>In high-rise buildings, MEP services generally include:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Mechanical:</strong> HVAC systems, air conditioning and ventilation.</li>
                    <li><strong>Electrical:</strong> Power distribution, lighting, electrical layouts and backup systems.</li>
                    <li><strong>Plumbing:</strong> Water supply, drainage and wastewater management.</li>
                    <li><strong>Fire Fighting:</strong> Fire protection systems, sprinklers and fire safety installations.</li>
                </ul>
                <p>Proper coordination between these systems is particularly important in tall buildings, where limited space and complex layouts require careful planning.</p>
            </>,
        },
        {
            question: "What Makes a Good MEP Consultant for High-Rise Projects?",
            answer: <>
                <p>A good MEP consultant understands building requirements, technical standards and coordination challenges. Experienced high rise consultants also focus on integrating different building services before construction begins.</p>
                <p>Some important qualities to look for include:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>BIM Expertise:</strong> Ability to develop coordinated 3D models using tools such as Revit MEP.</li>
                    <li><strong>Clash Detection:</strong> Identifying conflicts between HVAC ducts, electrical systems and plumbing pipelines.</li>
                    <li><strong>Technical Documentation:</strong> Preparing accurate drawings and construction-ready documents.</li>
                    <li><strong>Project Coordination:</strong> Working closely with architects, structural engineers and contractors.</li>
                    <li><strong>Cost and Space Efficiency:</strong> Planning building services to minimise material wastage and avoid expensive site modifications.</li>
                </ul>
                <p>Shreshtha Consultants provides integrated MEP design solutions, including HVAC, electrical, plumbing, fire-fighting and BIM coordination, helping developers and project teams plan efficient building infrastructure.</p>
            </>,
        },
    ],
    ctaText: "Request Electrical Proposal",
};
export const HVAC_SERVICE: ServiceContent = {
    slug: "hvac", name: "HVAC",
    title: <>HVAC design that keeps your building <span className="text-[#ed2967]">breathing comfortably</span></>,
    description: <p>HVAC systems are the lungs of a building, bringing in fresh air, removing unwanted heat and maintaining comfortable indoor conditions. At Shreshtha Consultants, we design heating, ventilation and air-conditioning systems using project-specific heat load calculations, equipment selection, ducting and chilled-water layouts. Our designs are coordinated with other building services and developed with reference to applicable project requirements and standards, including NBC 2016, ECBC and ASHRAE.</p>,
    highlights: [
        "Air conditioning and cooling systems",
        "Copper piping and ducting layouts",
        "Air exhaust and chiller plans",
        "Comprehensive schematics",
        "Precise bill of quantities",
        "Expert product recommendations"
    ],
    deliverablesTitle: "HVAC design deliverables",
    deliverablesIntro: <p>Select a deliverable to see what&apos;s included. Every package is issued in CAD and PDF, ready for tender and construction.</p>,
    deliverables: [
        {
            title: "HVAC DBR",
            description: "Sets the HVAC design criteria before drawings begin, including indoor and outdoor design conditions, system selection, fresh-air requirements and applicable project standards.",
            tags: ["Design conditions", "System selection", "Applicable codes"],
            imageSrc: imageUrl("/Services/HVAC/designdel2.png"),
        },
        {
            title: "Heat load calculation",
            description: "Room-by-room cooling load calculations establish the capacity required for the selected HVAC equipment and help avoid inappropriate equipment sizing.",
            tags: ["Room-by-room loads", "Equipment sizing", "Fresh air"],
            imageSrc: imageUrl("/Services/HVAC/designdel6.png"),
        },
        {
            title: "Ducting layouts",
            description: "Shows supply, return and fresh-air duct routes, duct sizes, diffuser positions and dampers, coordinated with ceiling levels and other building services.",
            tags: ["Duct sizing", "Diffuser layout", "Ceiling coordination"],
            imageSrc: imageUrl("/Services/HVAC/designdel3.png"),
        },
        {
            title: "Chiller plans",
            description: "Defines the chiller plant arrangement, including chillers, pumps, cooling towers and chilled-water piping, with access and maintenance requirements considered in the layout.",
            tags: ["Plant layout", "Chilled water piping", "Pump selection"],
            imageSrc: imageUrl("/Services/HVAC/designdel4.png"),
        },
        {
            title: "Ventilation & exhaust",
            description: "Details ventilation and exhaust provisions for areas such as toilets, kitchens and basements, along with staircase pressurisation where required by the project.",
            tags: ["Kitchen exhaust", "Basement ventilation", "Stair pressurisation"],
        },
        {
            title: "HVAC BOQ",
            description: "Lists HVAC equipment, materials and associated quantities from the design to support cost estimation, procurement and contractor tendering.",
            tags: ["Quantities", "Specifications", "Product recommendations"],
            imageSrc: imageUrl("/Services/HVAC/designdel5.png"),
        },
    ],
    comparisonTitle: "AI Assisted HVAC Design",
    comparisonIntro: <p>At Shreshtha Consultants, we specialize in sustainable HVAC system designs that optimize indoor environments. Our advanced software creates NBC 2016-compliant MEP designs and detailed BOQs.</p>,
    comparisons: [
    {
        "title": "Drawing turnaround",
        "left": {
            "label": "Conventional consultant",
            "caption": "Manual drafting, weeks per revision"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Automated drafting, faster revisions"
        }
    },
    {
        "title": "BOQ accuracy",
        "left": {
            "label": "Conventional consultant",
            "caption": "Quantities estimated separately"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Quantities taken from the design"
        }
    },
    {
        "title": "Coordination",
        "left": {
            "label": "Conventional consultant",
            "caption": "Clashes found on site"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Resolved in BIM before issue"
        }
    },
    {
        "title": "Compliance",
        "left": {
            "label": "Conventional consultant",
            "caption": "Checked at the end"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Built into the design basis"
        }
    }
],
    aboutTitle: "HVAC Design Consultants for Efficient and Comfortable Buildings",
    about: [
        {
            text: "An HVAC system does more than cool a building. It needs to maintain indoor comfort, provide adequate ventilation and operate efficiently over time. At Shreshtha Consultants, our MEP designers plan heating, ventilation and air-conditioning systems—from heat load calculations and equipment selection to ducting, chilled-water piping and ventilation layouts—according to the building’s requirements.",
        },
        {
            title: "HVAC Design That Starts with Coordination",
            text: <>
                <p>HVAC problems often become visible during installation. A duct may clash with a structural beam, an indoor unit may have insufficient maintenance space, or a chilled-water pipe may interfere with electrical or plumbing services. These issues can lead to rerouting, ceiling changes and unnecessary delays.</p>
                <p>We work to identify these issues early. Using coordinated BIM workflows, we check HVAC layouts against architectural, structural, electrical, plumbing and fire-fighting drawings. This helps identify potential clashes during the design stage rather than during construction.</p>
            </>,
        },
        {
            title: "Our HVAC Design Scope and Deliverables",
            text: <>
                <p>We provide detailed engineering documentation to support accurate HVAC planning and execution, including:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Design Basis Report (DBR):</strong> Design criteria, indoor and outdoor conditions, ventilation requirements and system selection.</li>
                    <li><strong>Heat Load Calculations:</strong> Room-wise cooling load calculations to determine suitable HVAC equipment capacity.</li>
                    <li><strong>Ducting Layouts:</strong> Supply, return and fresh-air duct routes, duct sizing, diffuser positions and dampers.</li>
                    <li><strong>Chiller Plant Layouts:</strong> Chiller, pump, cooling tower and chilled-water piping arrangements, including equipment access and maintenance requirements.</li>
                    <li><strong>Ventilation and Exhaust Layouts:</strong> Fresh-air and exhaust systems for toilets, kitchens, basements and other required areas.</li>
                    <li><strong>HVAC BOQ and Product Recommendations:</strong> Equipment quantities, material specifications and suitable product recommendations aligned with the design.</li>
                </ul>
                <p>Each deliverable helps contractors understand equipment, routing and installation requirements before construction begins.</p>
            </>,
        },
        {
            title: "HVAC Design for Comfort and Building Performance",
            text: <>
                <p>A properly designed HVAC system depends on more than equipment capacity. Air distribution, fresh-air requirements, duct sizing and equipment placement all affect its performance.</p>
                <p>Our designs are developed with reference to applicable project requirements and standards, including NBC 2016, ECBC and relevant ASHRAE guidelines, wherever applicable.</p>
                <p>We also consider practical details such as ceiling space, equipment access, ventilation requirements and maintenance provisions to support reliable system operation over time.</p>
            </>,
        },
        {
            title: "HVAC Design for Different Building Types",
            text: <>
                <p>Every building has different cooling and ventilation requirements. We plan HVAC systems according to their usage and operational needs:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Hotels and Resorts:</strong> Guest room cooling, lobby air conditioning, kitchen ventilation and common-area comfort.</li>
                    <li><strong>Commercial Offices:</strong> HVAC layouts for workspaces, meeting rooms, reception areas and shared facilities.</li>
                    <li><strong>Retail Spaces and Malls:</strong> Cooling and ventilation for shops, corridors, food courts and large common areas.</li>
                    <li><strong>Hospitals and Institutions:</strong> HVAC planning based on specific ventilation and indoor environmental requirements.</li>
                    <li><strong>Industrial Buildings:</strong> Cooling, ventilation and exhaust arrangements based on equipment loads and operational activities.</li>
                </ul>
                <p>As experienced MEP consultants, we understand that an office&apos;s HVAC requirements differ from those of a hospital or factory. Each project needs a practical engineering approach based on its building layout and usage.</p>
            </>,
        },
        {
            title: "AI-Assisted HVAC Design and Automation",
            text: <>
                <p>We use in-house automation software to support MEP design activities and prepare detailed bills of quantities. This helps streamline repetitive tasks while allowing our engineers to focus on system planning, equipment selection and technical coordination.</p>
                <p>Our approach supports:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Faster Design Revisions:</strong> Streamlining repetitive drawing and documentation activities.</li>
                    <li><strong>BOQ Preparation:</strong> Quantity extraction to maintain better alignment between HVAC drawings and material schedules.</li>
                    <li><strong>System Coordination:</strong> Reviewing duct routes and equipment positions alongside other building services.</li>
                    <li><strong>Documentation Consistency:</strong> Organising design information and equipment requirements for review and execution.</li>
                </ul>
                <p>By combining engineering expertise with digital tools and automation, we aim to make the HVAC design process more organised and efficient.</p>
            </>,
        },
    ],
    faqs: [
        {
            question: "What Does HVAC Design Include in a Building?",
            answer: <>
                <p>HVAC design covers the planning of heating, ventilation and air conditioning systems to maintain comfortable indoor temperatures and good air quality.</p>
                <p>It generally includes:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Air conditioning and cooling layouts.</li>
                    <li>Ducting and copper piping layouts.</li>
                    <li>Air exhaust and ventilation systems.</li>
                    <li>Chiller system planning.</li>
                    <li>Heat load calculations.</li>
                    <li>HVAC schematics and BOQs.</li>
                </ul>
            </>,
        },
        {
            question: "What Is the Difference Between a Chiller System and a VRF System?",
            answer: <>
                <p>Both systems provide cooling, but they use different methods to distribute it throughout a building.</p>
                <div role="region" aria-label="Chiller and VRF system comparison" tabIndex={0} className="overflow-x-auto rounded-xl border border-[#e3e0d8] focus-visible:outline-2 focus-visible:outline-[#ed2967]">
                    <table className="w-full min-w-[480px] border-collapse text-left text-[14px] leading-[1.7]">
                        <thead className="bg-[#f7f6f2] text-[#101418]">
                            <tr><th scope="col" className="px-4 py-3">Chiller System</th><th scope="col" className="px-4 py-3">VRF System</th></tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-[#e3e0d8]"><td className="px-4 py-3 align-top">Uses chilled water for cooling.</td><td className="px-4 py-3 align-top">Uses refrigerant for cooling.</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><td className="px-4 py-3 align-top">Suitable for large buildings and facilities.</td><td className="px-4 py-3 align-top">Suitable for offices, hotels and commercial spaces.</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><td className="px-4 py-3 align-top">Uses chilled water pumps and piping.</td><td className="px-4 py-3 align-top">Uses refrigerant piping.</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><td className="px-4 py-3 align-top">Generally serves larger centralised cooling requirements.</td><td className="px-4 py-3 align-top">Allows individual zone temperature control.</td></tr>
                        </tbody>
                    </table>
                </div>
            </>,
        },
        {
            question: "How Is Cooling Load Calculated for a Building?",
            answer: <>
                <p>Cooling load calculation estimates how much heat an air conditioning system needs to remove to maintain the required indoor temperature.</p>
                <p>It considers factors such as:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Room size and ceiling height.</li>
                    <li>Number of occupants.</li>
                    <li>Windows and heat from sunlight.</li>
                    <li>Lighting and electrical equipment.</li>
                    <li>Outdoor temperature and building orientation.</li>
                </ul>
                <p>Accurate calculations help select the right cooling equipment and avoid unnecessary energy consumption.</p>
            </>,
        },
        {
            question: "What Is CFM in HVAC Design?",
            answer: <>
                <p>CFM stands for Cubic Feet per Minute. It measures the volume of air an HVAC system moves through a space in one minute.</p>
                <p>It is important in HVAC design because it helps determine:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Airflow requirements for each room.</li>
                    <li>Proper duct and diffuser sizing.</li>
                    <li>Ventilation and fresh air requirements.</li>
                    <li>Effective cooling and air distribution.</li>
                </ul>
                <p>Correct CFM calculations help maintain indoor comfort and prevent uneven airflow.</p>
            </>,
        },
        {
            question: "Is HVAC Still in High Demand?",
            answer: <>
                <p>Yes, HVAC continues to be in demand as residential, commercial and industrial buildings require efficient cooling and ventilation systems.</p>
                <p>Demand is also growing with the development of data centres, hospitals, manufacturing facilities and smart buildings. Energy efficiency and indoor air quality requirements are creating further opportunities for HVAC engineers and designers.</p>
            </>,
        },
        {
            question: "Will HVAC Be Replaced by AI?",
            answer: <>
                <p>No, AI is unlikely to replace HVAC professionals completely. Instead, it is changing how HVAC systems are designed, monitored and maintained.</p>
                <p>AI can help with:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Predicting equipment maintenance needs.</li>
                    <li>Monitoring energy consumption.</li>
                    <li>Automating temperature controls.</li>
                    <li>Analysing system performance.</li>
                </ul>
                <p>However, HVAC design still requires engineering judgement, building-specific calculations, technical coordination and on-site expertise. AI is more likely to support HVAC professionals than replace them.</p>
            </>,
        },
    ],
    ctaTitle: <>We are the MEP consultants helping your building <span className="text-[#ed2967]">breathe better and perform more efficiently</span>.</>,
    ctaDescription: "Share your drawings — we'll review the requirements and respond with the proposed scope, timeline and fee.",
    ctaText: "Request HVAC Proposal",
};
export const PLUMBING_SERVICE: ServiceContent = {
    slug: "plumbing", name: "Plumbing",
    title: (<>
            Plumbing design that keeps your building&apos;s{" "}
            <span className="text-[#ed2967]">circulatory system flowing</span>
          </>),
    description: (<>
            <p>
              Plumbing systems are the circulatory system of a building, moving clean water to where it is needed and carrying wastewater safely away. At Shreshtha Consultants, we design water supply, hot water, drainage and related plumbing systems based on project demand and operating requirements. From pipe routing and riser diagrams to pump and tank sizing, our coordinated designs support reliable water distribution, efficient drainage and practical installation.
            </p>
          </>),
    highlights: [
        "Water supply, drainage and pipeline networks",
        "Detailed plumbing system BOQ",
        "Compliance with the National Building Codes (NBC), 2016"
    ],
    deliverablesTitle: "Plumbing design deliverables",
    deliverablesIntro: <p>Select a deliverable to see what&apos;s included. Every package is issued in CAD and PDF, ready for tender and construction.</p>,
    deliverables: [
        {
            title: "Plumbing DBR",
            description: "Establishes the plumbing design criteria before drawings begin, including water demand, storage capacity, source of supply, hot-water requirements and applicable project standards.",
            tags: ["Water demand", "Storage & supply", "Applicable codes"],
            imageSrc: imageUrl("/Services/Plumbing/designdel4.png"),
        },
        {
            title: "Plumbing water supply",
            description: "Shows the cold- and hot-water distribution network across floors and toilets, including pipe sizes, routes and isolation valve locations.",
            tags: ["Cold & hot water", "Pipe sizing", "Valve locations"],
            imageSrc: imageUrl("/Services/Plumbing/designdel2.png"),
        },
        {
            title: "Plumbing drainage layout",
            description: "Maps soil, waste and rainwater drainage routes, showing pipe slopes, manholes and inspection chambers and their connection to the sewer or STP.",
            tags: ["Soil & waste", "Rainwater", "Manholes & slopes"],
            imageSrc: imageUrl("/Services/Plumbing/designdel5.png"),
        },
        {
            title: "Plumbing SLD",
            description: "Presents the plumbing riser and schematic diagrams, tracing pipe sizes, tanks, pumps and valves from the source of supply to the building's floors.",
            tags: ["Riser diagrams", "Pipe sizing", "Valves & pumps"],
            imageSrc: imageUrl("/Services/Plumbing/designdel3.png"),
        },
        {
            title: "Pump & tank sizing",
            description: "Documents the calculated capacities for underground and overhead tanks, transfer and pressure pumps, and hot-water generators based on project demand.",
            tags: ["Tank capacities", "Pump selection", "Hot water"],
        },
        {
            title: "Plumbing BOQ",
            description: "Lists plumbing materials, equipment and associated quantities from the design to support cost estimation, procurement and contractor tendering.",
            tags: ["Quantities", "Specifications", "Product recommendations"],
            imageSrc: imageUrl("/Services/Plumbing/designdel1.png"),
        },
    ],
    comparisonTitle: "AI Assisted Plumbing Design",
    comparisonIntro: (<>
            <p>
              At Shreshtha Consultants, we specialize in comprehensive plumbing
              design, by leveraging advanced technology and our deep industry
              knowledge. Shreshtha Consultants delivers plumbing solutions that
              are not only efficient and code-compliant but also tailored to
              each project’s unique requirements. Our approach ensures that
              every aspect of your building’s plumbing system is meticulously
              planned and executed to the highest standards, ensuring full
              compliance with the National Building Codes (NBC), 2016.
            </p>
          </>),
    comparisons: [
        {
            title: "Drawing turnaround",
            left: { label: "Conventional consultant", caption: "Manual drafting, weeks per revision" },
            right: { label: "Shreshtha Consultants", caption: "Automated drafting, faster revisions" },
        },
        {
            title: "BOQ accuracy",
            left: { label: "Conventional consultant", caption: "Quantities estimated separately" },
            right: { label: "Shreshtha Consultants", caption: "Quantities taken from the design" },
        },
        {
            title: "Coordination",
            left: { label: "Conventional consultant", caption: "Clashes found on site" },
            right: { label: "Shreshtha Consultants", caption: "Resolved in BIM before issue" },
        },
        {
            title: "Compliance",
            left: { label: "Conventional consultant", caption: "Checked at the end" },
            right: { label: "Shreshtha Consultants", caption: "Built into the design basis" },
        },
    ],
    aboutTitle: "Plumbing Design Consultants for Efficient, Code-Compliant Buildings",
    about: [
        {
            text: "Water comes in, waste goes out, and everything in between has to work quietly for years. At Shreshtha Consultants, our MEP designers plan complete plumbing installations—from incoming water connections and overhead tanks to drainage networks and individual fixtures—so the system meets building requirements and stays reliable over time.",
        },
        {
            title: "Plumbing Design That Starts with Coordination",
            text: <>
                <p>Plumbing problems rarely show up in the drawings. They show up on site, when a soil pipe meets a beam that was never checked, or a water line sits where the cable tray was supposed to go. By then, someone is cutting, rerouting and explaining the delay.</p>
                <p>We work to prevent that. Our plumbing layouts are checked against structural, HVAC, electrical and fire-fighting drawings before they leave the office. If a clash exists, we find it during the design stage—not during construction.</p>
            </>,
        },
        {
            title: "Our Plumbing Design Scope and Deliverables",
            text: <>
                <p>We provide detailed engineering documentation to support accurate planning and execution, including:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Design Basis Report: Design criteria, water demand calculations and system selection.</li>
                    <li>Supply and Drainage Layouts: Incoming connections, tanks, pumping, soil-waste-vent piping, slopes and external connections.</li>
                    <li>Plumbing SLDs: Single-line diagrams showing the overall water supply and drainage network.</li>
                    <li>Vertical Stack Piping and Wall Elevations: Multi-floor pipeline planning and fixture connection details.</li>
                    <li>Rainwater and Stormwater Drainage: Roof drainage and stormwater management arrangements.</li>
                    <li>BOQ and Product Recommendations: Material quantities and equipment recommendations aligned with the drawings.</li>
                </ul>
                <p>Each deliverable helps contractors understand installation requirements before construction begins.</p>
            </>,
        },
        {
            title: "Code-Compliant Plumbing Engineering",
            text: <>
                <p>Our designs reference the National Building Code of India 2016, relevant Indian Standards and applicable local regulations. Where ECBC 2017 applies, we consider water-efficiency provisions, and for hospitality projects we account for hotel operator requirements that may exceed standard codes.</p>
                <p>We also pay attention to practical details—hot water distribution, pipe expansion, anchoring and maintenance access—that reduce long-term leakage risks and make systems easier to operate.</p>
            </>,
        },
        {
            title: "Plumbing Design for Different Building Types",
            text: <>
                <p>Every building has different plumbing priorities. We tailor our designs accordingly:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Hotels and Resorts: Guest room plumbing, hot water systems and back-of-house planning.</li>
                    <li>Commercial Offices: Common toilets, pantry provisions and flexibility for future tenant fit-outs.</li>
                    <li>Retail Spaces and Malls: High-traffic washrooms, food court drainage and grease trap coordination.</li>
                    <li>Institutions and Factories: Process water, specialised drainage and maintenance-friendly layouts.</li>
                </ul>
                <p>As experienced MEP consultants, we understand that a factory&apos;s plumbing design is not the same as a hotel&apos;s, and each needs a different engineering approach.</p>
            </>,
        },
        {
            title: "AI-Assisted Plumbing Design and Automation",
            text: "We use in-house automation for repetitive activities such as fixture placement, pipe sizing and quantity extraction. Software handles the repetitive work, while our engineers focus on system selection, coordination and checking the final drawings. This keeps revisions faster and BOQs aligned with the design.",
        },
    ],
    faqs: [
        { question: "What Does Plumbing Design Include in a Building?", answer: (<><p>{"Plumbing design covers the planning of water supply, drainage and pipeline networks to ensure smooth water distribution and wastewater disposal."}</p><p>{"It generally includes:"}</p><ul className="list-disc space-y-1 pl-6"><li>{"Water supply and distribution layouts."}</li><li>{"Drainage and sewage pipeline planning."}</li><li>{"Plumbing system schematics (SLD)."}</li><li>{"Water storage and pipeline arrangements."}</li><li>{"BOQ and design documentation."}</li></ul></>) },
        { question: "Why Is Proper Plumbing Design Important in High-Rise Buildings?", answer: (<><p>{"In high-rise buildings, water needs to reach multiple floors at the right pressure while wastewater must drain safely."}</p><p>{"Proper plumbing design helps:"}</p><ul className="list-disc space-y-1 pl-6"><li>{"Maintain consistent water pressure."}</li><li>{"Prevent leakage and drainage issues."}</li><li>{"Plan vertical pipelines and service shafts."}</li><li>{"Reduce maintenance problems."}</li><li>{"Avoid costly changes during construction."}</li></ul></>) },
        { question: "How Do You Prevent Drainage Problems in Commercial Buildings?", answer: (<><p>{"Drainage problems often occur due to poor pipe routing, incorrect slopes or inadequate planning."}</p><p>{"A well-designed drainage system considers pipe sizing, proper slopes, ventilation and inspection points. This helps wastewater flow smoothly and reduces the chances of blockages and unpleasant odours."}</p></>) },
        { question: "What Is a Plumbing BOQ, and Why Is It Required?", answer: (<><p>{"A Plumbing BOQ (Bill of Quantities) is a detailed list of materials, equipment and quantities required for a project's plumbing system."}</p><p>{"It helps estimate project costs, plan material requirements and maintain better control over construction expenses."}</p></>) },
        { question: "What Should Be Included in a Plumbing Design Drawing?", answer: (<><p>{"A plumbing design drawing shows how water supply and drainage systems will be arranged throughout a building."}</p><p>{"It generally includes:"}</p><ul className="list-disc space-y-1 pl-6"><li>{"Water supply layouts."}</li><li>{"Drainage and sewerage layouts."}</li><li>{"Pipe routes and connection details."}</li><li>{"Plumbing system schematics (SLD)."}</li><li>{"Equipment and material specifications."}</li></ul><p>{"These drawings help contractors understand the design before starting installation."}</p></>) },
        { question: "What Is the 135 Rule in Plumbing?", answer: (<><p>{"The 135 rule in plumbing refers to maintaining a suitable slope in drainage pipes to ensure wastewater flows smoothly through the system. It is commonly discussed in relation to pipe gradients and drainage layout planning."}</p><p>{"However, the exact meaning can vary depending on the plumbing standard or local practice."}</p></>) }
    ],
    ctaText: "Request Plumbing Proposal",
};
export const FIRE_FIGHTING_SERVICE: ServiceContent = {
    slug: "fire-fighting", name: "Fire Fighting",
    heroKicker: "Our services · Fire-fighting design",
    title: (<>
            Fire-fighting design that gives your building an{" "}
            <span className="text-[#ed2967]">immune system against fire</span>
          </>),
    description: (<p>
            Fire-fighting systems act as a building&apos;s immune system, helping detect, control and contain fire to protect occupants and property. At Shreshtha Consultants, we design fire protection systems including sprinklers, hydrants, fire pumps, water storage and portable extinguishers. Our layouts and hydraulic calculations are developed with reference to applicable fire safety requirements, including NBC 2016 Part 4 and relevant IS codes, and coordinated with the building&apos;s other services.
          </p>),
    highlights: [
        "Fire sprinkler and hydrant system layouts",
        "Fire alarm systems",
        "Detailed BOQs",
        "Expert product recommendations"
    ],
    deliverablesTitle: "Fire fighting design deliverables",
    deliverablesIntro: <p>Select a deliverable to see what&apos;s included. Every package is issued in CAD and PDF, ready for tender and construction.</p>,
    deliverables: [
        {
            title: "Fire-fighting DBR",
            description: "Establishes the fire-fighting design criteria before drawings begin, including building classification, hazard category, fire-water storage requirements and applicable codes.",
            tags: ["Occupancy class", "Hazard category", "NBC 2016 Part 4"],
            imageSrc: imageUrl("/Services/Fire-Fighting/designdel2.png"),
        },
        {
            title: "Fire sprinkler layout",
            description: "Shows sprinkler head locations and coverage, pipe sizes based on hydraulic calculations, and the position of zone control valves.",
            tags: ["IS 15105", "Hydraulic calculations", "Zone valves"],
            imageSrc: imageUrl("/Services/Fire-Fighting/designdel4.png"),
        },
        {
            title: "Fire hydrant layout",
            description: "Maps internal and yard hydrants, hose reels and fire brigade inlets so the planned system provides coverage throughout the building and site.",
            tags: ["Internal hydrants", "Yard hydrants", "Hose reels"],
            imageSrc: imageUrl("/Services/Fire-Fighting/designdel1.png"),
        },
        {
            title: "Pump room & fire tanks",
            description: "Details the fire pump room arrangement and fire-water tank capacities, including the main, jockey and diesel pumps sized to the system demand.",
            tags: ["Fire pumps", "Tank capacity", "Pump room layout"],
            imageSrc: imageUrl("/Services/Fire-Fighting/designdel1.png"),
        },
        {
            title: "Extinguisher layout",
            description: "Identifies portable extinguisher types and locations for the different areas of the building, with selection based on the fire risks of each space.",
            tags: ["IS 2190", "Extinguisher types", "Travel distance"],
        },
        {
            title: "Fire-fighting BOQ",
            description: "Lists fire-fighting equipment, materials and associated quantities from the design to support cost estimation, procurement and contractor tendering.",
            tags: ["Quantities", "Specifications", "Product recommendations"],
            imageSrc: imageUrl("/Services/Fire-Fighting/designdel3.png"),
        },
    ],
    comparisonTitle: "AI Assisted Fire-Fighting Design",
    comparisonIntro: (<p>
            At Shreshtha Consultants, we specialize in designing fire-fighting
            systems essential for modern buildings, using advanced automation
            tools for MEP designs and BOQs, all compliant with NBC 2016
            standards.
          </p>),
    comparisons: [
    {
        "title": "Drawing turnaround",
        "left": {
            "label": "Conventional consultant",
            "caption": "Manual drafting, weeks per revision"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Automated drafting, faster revisions"
        }
    },
    {
        "title": "BOQ accuracy",
        "left": {
            "label": "Conventional consultant",
            "caption": "Quantities estimated separately"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Quantities taken from the design"
        }
    },
    {
        "title": "Coordination",
        "left": {
            "label": "Conventional consultant",
            "caption": "Clashes found on site"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Resolved in BIM before issue"
        }
    },
    {
        "title": "Compliance",
        "left": {
            "label": "Conventional consultant",
            "caption": "Checked at the end"
        },
        "right": {
            "label": "Shreshtha Consultants",
            "caption": "Built into the design basis"
        }
    }
],
    aboutTitle: "Fire-Fighting Design Consultants for Safer, Code-Compliant Buildings",
    about: [
        {
            text: "A fire protection system is only as effective as its planning. From detecting a fire to providing sufficient water pressure for firefighting, every component needs to work together. At Shreshtha Consultants, our MEP designers plan fire-fighting systems around the building layout, occupancy and safety requirements to help protect occupants and property.",
        },
        {
            title: "Fire-Fighting Design That Starts Before Construction",
            text: <>
                <p>Fire protection problems often become visible during installation. A sprinkler pipe may conflict with an HVAC duct, a fire hydrant may not provide the required coverage, or a pump room may lack sufficient space for equipment. These issues can lead to design changes, installation delays and additional construction costs.</p>
                <p>We work to identify these challenges early. Our engineers coordinate fire-fighting layouts with structural, electrical, plumbing and HVAC drawings to check equipment locations, pipe routes and system requirements before construction. This helps reduce potential clashes and unnecessary on-site modifications.</p>
            </>,
        },
        {
            title: "Our Fire-Fighting Design Scope and Deliverables",
            text: <>
                <p>We provide detailed engineering drawings and documentation to support fire protection planning and installation, including:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Design Basis Report (DBR):</strong> Design criteria based on building classification, occupancy, hazard category, fire-water requirements and applicable safety codes.</li>
                    <li><strong>Fire Sprinkler Layouts:</strong> Sprinkler head locations, coverage areas, pipe routing, zone control valves and pipe sizing based on hydraulic calculations.</li>
                    <li><strong>Fire Hydrant Layouts:</strong> Internal and external hydrants, yard hydrants, hose reels and fire brigade inlets for firefighting coverage.</li>
                    <li><strong>Fire Pump Room and Tank Layouts:</strong> Fire-water storage tanks, pump room arrangements and positioning of main, jockey and diesel pumps.</li>
                    <li><strong>Fire Extinguisher Layouts:</strong> Suitable extinguisher types and locations based on the fire risks in different building areas.</li>
                    <li><strong>Fire Alarm Systems:</strong> Fire detection and alarm arrangements to support early warning and occupant safety.</li>
                    <li><strong>Fire-Fighting BOQ and Product Recommendations:</strong> Equipment quantities, material specifications and suitable product recommendations for estimation and procurement.</li>
                </ul>
            </>,
        },
        {
            title: "Code-Compliant Fire Protection Engineering",
            text: <>
                <p>Fire-fighting design must consider building occupancy, fire hazards, water supply and applicable safety regulations. Our designs are developed with reference to the National Building Code of India 2016, particularly Part 4 (Fire and Life Safety), relevant Indian Standards and applicable local fire authority requirements.</p>
                <p>Important design considerations include:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>NBC 2016 Part 4:</strong> Fire and life safety provisions for different building occupancies.</li>
                    <li><strong>IS 15105:</strong> Guidelines for the design and installation of fixed automatic sprinkler systems.</li>
                    <li><strong>IS 2190:</strong> Selection, installation and maintenance of portable fire extinguishers.</li>
                    <li><strong>Hydraulic Calculations:</strong> Assessment of water flow and pressure requirements for firefighting systems.</li>
                    <li><strong>Fire-Water Storage:</strong> Planning tank capacity according to applicable project requirements.</li>
                    <li><strong>Equipment Selection:</strong> Identifying suitable pumps, valves, sprinklers and firefighting equipment.</li>
                </ul>
                <p>Considering these requirements during design helps address potential compliance issues and supports a reliable fire protection system.</p>
            </>,
        },
        {
            title: "Fire-Fighting Design for Different Building Types",
            text: <>
                <p>Every building has different fire protection requirements depending on its occupancy, layout and potential fire hazards. We plan systems according to the specific needs of each project.</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Hotels and Resorts:</strong> Sprinkler coverage, hydrant networks, fire alarm systems and protection for guest rooms and common areas.</li>
                    <li><strong>Commercial Offices:</strong> Fire detection, sprinkler layouts, hydrant systems and protection for electrical and service areas.</li>
                    <li><strong>Retail Spaces and Malls:</strong> Fire protection for large public areas, food courts, retail outlets and high-occupancy spaces.</li>
                    <li><strong>Hospitals and Institutions:</strong> Fire safety arrangements considering occupant movement, evacuation requirements and specialised areas.</li>
                    <li><strong>Factories and Industrial Buildings:</strong> Fire protection planning based on operational activities, stored materials and specific fire hazards.</li>
                </ul>
                <p>As experienced MEP consultants, we understand that fire protection cannot follow a one-size-fits-all approach. Each building needs a design based on its use, layout and applicable safety requirements.</p>
            </>,
        },
        {
            title: "AI-Assisted Fire-Fighting Design and Automation",
            text: <>
                <p>We use in-house automation tools to support MEP design activities and BOQ preparation. These tools streamline repetitive drafting and quantity-related tasks, allowing our engineers to focus on technical decisions, hydraulic calculations and coordination.</p>
                <p>Our approach supports:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Faster Drawing Revisions:</strong> Streamlining repetitive drafting activities.</li>
                    <li><strong>BOQ Preparation:</strong> Quantity extraction to maintain better alignment between drawings and material schedules.</li>
                    <li><strong>Design Coordination:</strong> Using coordinated BIM workflows to identify potential clashes with other building services.</li>
                    <li><strong>Compliance Review:</strong> Reviewing design criteria and applicable fire safety requirements during the design process.</li>
                </ul>
                <p>By combining engineering expertise with automation, we aim to improve documentation consistency and make the design process more efficient.</p>
            </>,
        },
    ],
    faqs: [
        { question: "What Does a Fire-Fighting System Include in a Building?", answer: (<><p>{"A fire-fighting system includes equipment and installations designed to detect, control and help extinguish fires inside a building."}</p><p>{"Common components include:"}</p><ul className="list-disc space-y-1 pl-6"><li>{"Fire sprinkler systems."}</li><li>{"Fire hydrant systems."}</li><li>{"Fire alarm and detection systems."}</li><li>{"Fire pumps and water storage tanks."}</li><li>{"Fire extinguishers and hose reels."}</li></ul></>) },
        { question: "What Is the Difference Between a Fire Sprinkler and a Fire Hydrant System?", answer: (<><p>{"Both systems help control fires, but they work differently."}</p><div className="overflow-x-auto"><table className="w-full min-w-[480px] border-collapse text-left"><thead><tr><th scope="col" className="border-b border-[#e3e0d8] px-3 py-3 font-bold">Fire Sprinkler System</th><th scope="col" className="border-b border-[#e3e0d8] px-3 py-3 font-bold">Fire Hydrant System</th></tr></thead><tbody><tr><td className="border-b border-[#e3e0d8] px-3 py-3 align-top">{"Uses automatic sprinkler heads."}</td><td className="border-b border-[#e3e0d8] px-3 py-3 align-top">{"Uses hydrant outlets and hose connections."}</td></tr><tr><td className="border-b border-[#e3e0d8] px-3 py-3 align-top">{"Activates when exposed to sufficient heat."}</td><td className="border-b border-[#e3e0d8] px-3 py-3 align-top">{"Requires manual operation."}</td></tr><tr><td className="border-b border-[#e3e0d8] px-3 py-3 align-top">{"Controls or suppresses fires near the affected area."}</td><td className="border-b border-[#e3e0d8] px-3 py-3 align-top">{"Provides water for firefighting operations."}</td></tr><tr><td className="border-b border-[#e3e0d8] px-3 py-3 align-top">{"Commonly installed in ceilings."}</td><td className="border-b border-[#e3e0d8] px-3 py-3 align-top">{"Installed at designated locations inside or outside buildings."}</td></tr></tbody></table></div></>) },
        { question: "Why Is a Fire Hydrant System Important in High-Rise Buildings?", answer: (<><p>{"In high-rise buildings, reaching a fire through staircases and corridors can be difficult. A fire hydrant system provides firefighters with accessible water points on different floors."}</p><p>{"It helps with:"}</p><ul className="list-disc space-y-1 pl-6"><li>{"Delivering water to upper floors."}</li><li>{"Supporting firefighting operations."}</li><li>{"Maintaining adequate water pressure."}</li><li>{"Improving emergency response inside the building."}</li></ul></>) },
        { question: "How Does an Automatic Fire Sprinkler System Work?", answer: (<><p>{"An automatic sprinkler system uses heat-sensitive sprinkler heads to control fires."}</p><p>{"When the temperature around a sprinkler head reaches its operating threshold, the sprinkler activates and releases water over the affected area. This helps control the spread of fire before it becomes more severe."}</p></>) },
        { question: "What Is the Role of NBC 2016 in Fire-Fighting System Design?", answer: (<><p>{"The National Building Code (NBC) 2016 provides guidelines for fire and life safety in buildings."}</p><p>{"It covers important aspects such as:"}</p><ul className="list-disc space-y-1 pl-6"><li>{"Fire detection and alarm systems."}</li><li>{"Fire hydrant and sprinkler installations."}</li><li>{"Emergency exits and evacuation routes."}</li><li>{"Fire protection requirements."}</li><li>{"Building safety and access for firefighting operations."}</li></ul><p>{"Following applicable fire safety requirements helps improve occupant safety and building compliance."}</p></>) },
        { question: "Why Should Fire-Fighting Design Be Planned Before Construction?", answer: (<><p>{"Planning fire-fighting systems early helps identify the space required for pipelines, sprinkler networks, hydrants and fire equipment."}</p><p>{"It also reduces coordination issues with electrical, plumbing and HVAC services, helping avoid expensive modifications during construction. Shreshtha Consultants, an experienced MEP consultant in Jaipur, provides coordinated design solutions to support safer and more efficient building projects."}</p></>) }
    ],
    ctaTitle: <>We are the MEP consultants designing the protection systems that help <span className="text-[#ed2967]">keep your building and its occupants safe</span>.</>,
    ctaDescription: "Share your drawings — we'll review the requirements and respond with the proposed scope, timeline and fee.",
    ctaText: "Request Fire-Fighting Proposal",
};
export const SAFETY_SECURITY_SERVICE: ServiceContent = {
    slug: "safety-and-security", name: "Safety and Security",
    heroKicker: "Our services · Safety & security design",
    title: (<>
            Safety &amp; security design that gives your building <span className="text-[#ed2967]">eyes, ears and the means to respond</span>
          </>),
    description: (<p>
            Safety and security systems are the eyes and ears of a building,
            helping monitor spaces, manage access and communicate important
            information. At Shreshtha Consultants, we design integrated CCTV,
            access control, data and telephone, and public address systems.
          </p>),
    highlights: [
        "CCTV, WiFi, telephone and data wiring",
        "Accurate BOQs",
        "Expert product recommendations"
    ],
    deliverablesTitle: "Safety and Security design deliverables",
    deliverablesIntro: "Select a deliverable to see what's included. Every package is issued in CAD and PDF, ready for tender and construction.",
    deliverables: [
        {
            title: "Safety & security DBR",
            description: "Establishes the security design criteria before drawings begin, including areas to be secured, camera and access-control points, network backbone and recording requirements.",
            tags: ["Security zones", "Network backbone", "Recording & storage"],
            imageSrc: imageUrl("/Services/Safety-and-Security/designdel1.png"),
        },
        {
            title: "CCTV wiring",
            description: "Shows camera locations, fields of view, cable routes to the network video recorder (NVR) and power provisions for each camera.",
            tags: ["Camera positions", "Field of view", "NVR & storage"],
            imageSrc: imageUrl("/Services/Safety-and-Security/designdel3.png"),
        },
        {
            title: "Data and telephone wiring",
            description: "Maps data and telephone outlets room by room, along with structured cabling routes, rack locations and network switch capacity.",
            tags: ["Data outlets", "Structured cabling", "Rack locations"],
            imageSrc: imageUrl("/Services/Safety-and-Security/designdel2.png"),
        },
        {
            title: "Access control",
            description: "Identifies card readers, door locks and boom barriers at the doors and gates requiring controlled access, with connections to the central controller.",
            tags: ["Card readers", "Door hardware", "Boom barriers"],
        },
        {
            title: "Public address system",
            description: "Shows speaker locations, public-address zones and amplifier requirements so announcements and background audio can be distributed across the planned areas.",
            tags: ["Speaker layout", "PA zones", "Amplifier sizing"],
        },
        {
            title: "Safety & security BOQ",
            description: "Lists safety and security equipment, materials and associated quantities from the design to support cost estimation, procurement and contractor tendering.",
            tags: ["Quantities", "Specifications", "Product recommendations"],
            imageSrc: imageUrl("/Services/Safety-and-Security/designdel4.png"),
        },
    ],
    comparisonTitle: "AI-assisted Safety and Security design",
    comparisonIntro: (<p>
            At Shreshtha Consultants, we design comprehensive safety, security,
            and communication systems that help monitor, manage, and prevent
            potential risks to building occupants. Using our advanced
            automation software, we create MEP designs and detailed bills of
            quantities (BOQ) that fully comply with NBC 2016 standards.
            
          </p>),
    comparisons: [
        {
            "title": "Drawings & BOQ",
            "left": {
                "label": "Design documentation",
                "caption": "Data and Telephone Wiring",
                "imageSrc": imageUrl("/Services/Safety-and-Security/designdel2.png")
            },
            "right": {
                "label": "Bill of quantities",
                "caption": "Safety Security BOQ",
                "imageSrc": imageUrl("/Services/Safety-and-Security/designdel4.png")
            }
        }
    ],
    aboutTitle: "Safety and Security Design Consultants for Smarter, More Secure Buildings",
    about: [
        {
            text: "A building needs more than strong doors and security personnel to stay protected. It needs properly planned surveillance, controlled access and reliable communication systems. At Shreshtha Consultants, we design integrated safety and security systems covering CCTV, access control, structured cabling and public address systems to help monitor spaces and manage building security.",
        },
        {
            title: "Safety and Security Design That Starts Before Construction",
            text: <>
                <p>Security problems often appear during installation. A CCTV camera may have a blocked view, network cables may not reach the equipment rack, or access control wiring may be missing at a restricted entrance. These issues can lead to additional cabling, drilling and changes to finished interiors.</p>
                <p>We work to prevent this through early design coordination. Our engineers plan camera locations, cable routes, network racks and access control points while checking them against architectural, electrical and other MEP drawings. This helps identify potential installation issues before construction begins.</p>
            </>,
        },
        {
            title: "Our Safety and Security Design Scope and Deliverables",
            text: <>
                <p>We provide detailed engineering drawings and documentation to support the planning and execution of building security and communication systems, including:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Design Basis Report (DBR):</strong> Security design criteria, including secured areas, camera locations, access control points and network requirements.</li>
                    <li><strong>CCTV Wiring Layouts:</strong> Camera positions, fields of view, cable routing, power provisions and connections to the Network Video Recorder (NVR).</li>
                    <li><strong>Data and Telephone Wiring:</strong> Data outlets, telephone points, structured cabling routes, network racks and switch locations.</li>
                    <li><strong>Wi-Fi Wiring Layouts:</strong> Access point locations and network cabling for wireless connectivity throughout the building.</li>
                    <li><strong>Access Control Layouts:</strong> Card readers, electronic door locks, controlled entry points and boom barriers.</li>
                    <li><strong>Public Address (PA) System Layouts:</strong> Speaker locations, PA zones and amplifier requirements for announcements and communication.</li>
                </ul>
            </>,
        },
        {
            title: "Coordinated Safety and Security System Design",
            text: <>
                <p>Security systems involve multiple components that need to work together. CCTV cameras require suitable viewing angles and network connections, access control systems need properly planned wiring, and communication systems require adequate network infrastructure.</p>
                <p>Our design approach considers these requirements together rather than treating each system separately.</p>
                <p>Important planning considerations include:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Camera Coverage:</strong> Selecting suitable camera locations to reduce blind spots and improve surveillance coverage.</li>
                    <li><strong>Network Infrastructure:</strong> Planning structured cabling, network racks and switch capacity for reliable connectivity.</li>
                    <li><strong>Access Management:</strong> Identifying controlled entry points, card readers and electronic locking requirements.</li>
                    <li><strong>Communication Planning:</strong> Arranging speakers and PA zones according to the building layout.</li>
                    <li><strong>BIM-Based MEP Coordination:</strong> Using coordinated BIM workflows to check cable routes, camera positions and equipment against architectural, electrical and other building service layouts.</li>
                </ul>
                <p>This coordinated approach helps avoid installation conflicts and makes future maintenance and system expansion easier.</p>
            </>,
        },
        {
            title: "Safety and Security Design for Different Building Types",
            text: <>
                <p>Every building has different security requirements depending on its size, occupancy and daily activities. We plan systems according to the specific needs of each project:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Hotels and Resorts:</strong> CCTV coverage for entrances, reception areas, parking and common spaces, along with access control and communication systems.</li>
                    <li><strong>Commercial Offices:</strong> Surveillance, controlled entry points, structured data cabling and network infrastructure.</li>
                    <li><strong>Retail Spaces and Malls:</strong> Camera coverage for retail areas, corridors, entrances, parking spaces and service zones.</li>
                    <li><strong>Hospitals and Institutions:</strong> Surveillance and controlled access for important areas, along with data and communication infrastructure.</li>
                    <li><strong>Industrial Buildings:</strong> Security monitoring for large gates, restricted areas, storage facilities and operational spaces.</li>
                </ul>
                <p>As experienced MEP consultants, we understand that a hotel&apos;s security requirements differ from those of an industrial facility. Each project needs a practical design based on its layout, access requirements and future usage.</p>
            </>,
        },
        {
            title: "AI-Assisted Safety and Security Design and Automation",
            text: <>
                <p>We use in-house software to support MEP design activities and prepare detailed bills of quantities. This helps streamline repetitive tasks while allowing our engineers to focus on system planning, equipment selection and technical coordination.</p>
                <p>Our approach supports:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Faster Design Revisions:</strong> Streamlining repetitive drawing and documentation activities.</li>
                    <li><strong>BOQ Preparation:</strong> Quantity extraction to maintain better alignment between drawings and material schedules.</li>
                    <li><strong>System Coordination:</strong> Planning camera locations, network routes and equipment positions alongside building services.</li>
                    <li><strong>Documentation Consistency:</strong> Organising design information and equipment requirements for review and execution.</li>
                </ul>
                <p>By combining engineering expertise with automation, we aim to make the design process more organised and efficient.</p>
            </>,
        },
    ],
    faqs: [
        {
            question: "What Does a Safety and Security System Include in a Building?",
            answer: <>
                <p>A building safety and security system includes various installations that help monitor activities, manage communication and improve overall security.</p>
                <p>Common components include:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>CCTV surveillance systems.</li>
                    <li>Wi-Fi and network wiring.</li>
                    <li>Telephone communication systems.</li>
                    <li>Data cabling and connectivity.</li>
                    <li>Security system infrastructure.</li>
                </ul>
            </>,
        },
        {
            question: "How Many CCTV Cameras Are Required for a Commercial Building?",
            answer: <>
                <p>The number of CCTV cameras depends on the building&apos;s size, layout and security requirements.</p>
                <p>Entrances, exits, parking areas, corridors, reception areas and other important access points should be considered during camera placement. Proper planning helps avoid blind spots and ensures better coverage.</p>
            </>,
        },
        {
            question: "What Is the Difference Between CCTV and IP Camera Systems?",
            answer: <>
                <p>CCTV and IP cameras both provide video surveillance, but they differ in how they transmit and manage video.</p>
                <div role="region" aria-label="CCTV and IP camera comparison" tabIndex={0} className="overflow-x-auto rounded-xl border border-[#e3e0d8] focus-visible:outline-2 focus-visible:outline-[#ed2967]">
                    <table className="w-full min-w-[480px] border-collapse text-left text-[14px] leading-[1.7]">
                        <thead className="bg-[#f7f6f2] text-[#101418]">
                            <tr><th scope="col" className="px-4 py-3">CCTV Cameras</th><th scope="col" className="px-4 py-3">IP Cameras</th></tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-[#e3e0d8]"><td className="px-4 py-3 align-top">Traditionally use coaxial cables.</td><td className="px-4 py-3 align-top">Use network connections.</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><td className="px-4 py-3 align-top">Often connect to DVR systems.</td><td className="px-4 py-3 align-top">Commonly connect to NVR systems.</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><td className="px-4 py-3 align-top">Usually offer simpler installation.</td><td className="px-4 py-3 align-top">Support advanced network-based features.</td></tr>
                            <tr className="border-t border-[#e3e0d8]"><td className="px-4 py-3 align-top">Common in basic surveillance setups.</td><td className="px-4 py-3 align-top">Suitable for scalable surveillance networks.</td></tr>
                        </tbody>
                    </table>
                </div>
            </>,
        },
        {
            question: "Why Is Structured Cabling Important in Commercial Buildings?",
            answer: <>
                <p>Structured cabling provides an organised network infrastructure for internet, telephone and data communication.</p>
                <p>It helps reduce cable clutter, simplifies maintenance and makes it easier to expand network connections when a building&apos;s requirements change.</p>
            </>,
        },
        {
            question: "What Should Be Considered When Planning CCTV Camera Placement?",
            answer: <>
                <p>CCTV camera placement should be planned according to the building layout and security requirements.</p>
                <p>Important considerations include:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li>Entry and exit points.</li>
                    <li>Parking and common areas.</li>
                    <li>Camera viewing angles.</li>
                    <li>Lighting conditions.</li>
                    <li>Network connectivity and cable routing.</li>
                </ul>
                <p>Proper placement helps improve surveillance coverage and reduce blind spots.</p>
            </>,
        },
        {
            question: "Why Should Safety and Security Wiring Be Planned Before Construction?",
            answer: <>
                <p>Planning CCTV, Wi-Fi, telephone and data wiring early helps determine cable routes, equipment locations and network requirements.</p>
                <p>It also prevents clashes with electrical and other MEP services, reducing the need for drilling, rewiring and modifications later. Shreshtha Consultants provides coordinated safety and security design solutions as part of its MEP consultancy services.</p>
            </>,
        },
    ],
    ctaText: "Request Safety and Security Proposal",
};
