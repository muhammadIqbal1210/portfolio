import React, { useState } from 'react';
import { motion } from 'framer-motion';

import { ExternalLink, Github, Code, Award, Layers } from 'lucide-react';

const Projects = ({ darkMode }) => {
    const [activeTab, setActiveTab] = useState('projects');
    const [showModal, setShowModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const projects = [
        {
            title: 'Carbon Footprint Web Tracker',
            description: 'A dedicated web platform designed to calculate and monitor daily carbon emissions. It features an intuitive calculator to help users assess their environmental impact and promotes sustainable living through accurate data visualization.',
            technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
            image: '../carbonfootprint.webp',
            liveLink: 'https://github.com/muhammadIqbal1210/Carbon-Footprint',
            githubLink: 'https://github.com/muhammadIqbal1210/Carbon-Footprint'
        },
        {
            title: 'BEM Padang State Polytechnic Portal',
            description: 'An organizational management system developed for the Student Executive Board (BEM). This platform streamlines administrative workflows, simplifies information distribution, and enhances inter-departmental coordination.',
            technologies: ['CodeIgniter', 'PHP', 'Tailwind CSS', 'Bootstrap'],
            image: '../webbem.webp',
            liveLink: 'https://blanchedalmond-dove-382834.hostingersite.com/',
            githubLink: 'https://github.com/muhammadIqbal1210/Proyek_BEMPNP'
        },
        {
            title: 'E-Commerce Application',
            description: 'A mobile-based shopping application developed as a college project to simulate the e-commerce experience. It implements core features such as product selection, real-time cart management, and a responsive checkout process.',
            technologies: ['Flutter', 'Kotlin', 'PHP', 'MySQL'],
            image: '../ecommerce.webp',
            liveLink: 'https://github.com/muhammadIqbal1210/shop_iqbal',
            githubLink: 'https://github.com/muhammadIqbal1210/shop_iqbal'
        },
        {
            title: 'Hotel Reservation System',
            description: 'A mobile application project focusing on hotel booking logic. Users can browse available rooms, view facility details, and simulate real-time reservations, showcasing clean UI/UX and efficient database management.',
            technologies: ['Flutter', 'MySQL', 'PHP'],
            image: '../hotelapp.webp',
            liveLink: 'https://github.com/muhammadIqbal1210/hotelApp',
            githubLink: 'https://github.com/muhammadIqbal1210/hotelApp'
        },
        {
            title: 'Machine Learning For Inventory Management for Pharmacy',
            description: 'A machine learning-based inventory management system designed for pharmacies. This project utilizes predictive analytics to optimize stock levels, reduce waste, and ensure timely replenishment of medical supplies.',
            technologies: ['Python', 'PostgreSQL', 'Nuxt.js', 'Tailwind CSS'],
            image: '../pharma-prophet.webp',
            liveLink: 'https://pharmacast.web.id',
            githubLink: 'https://github.com/muhammadIqbal1210/pharma-prophet'
        },
        {
            title: 'Smart Contract and Smart IOT for Supply Chain Management in agriculture',
            description: 'A comprehensive project integrating smart contracts and IoT technology to enhance supply chain management in agriculture. This system enables real-time tracking of produce, automates transactions, and ensures transparency from farm to consumer.',
            technologies: ['Node.js', 'PostgreSQL', 'Next.js', 'Tailwind CSS'],
            image: '../electra.webp',
            liveLink: 'https://smartfarm.electratech.id',
            githubLink: 'https://github.com/muhammadIqbal1210/ElectraTech'
        },
        {
            title: 'Wordpress Web Universitas Andalas',
            description: 'A dynamic website was developed for Andalas University using WordPress. This project focused on providing a user-friendly interface, seamless content management, and responsive design for the university, allowing for easy user access. The project was developed collaboratively on a single server and deployed with Docker.',
            technologies: ['WordPress','docker','PHP', 'MySQL', 'CSS'],
            image: '../wpunand.webp',
            liveLink: 'https://dti.unand.ac.id/',
            githubLink: 'https://dti.unand.ac.id/'
        },
        {
            title: 'SmartFarm IoT Greenhouse & Blockchain Mobile App',
            description: 'A mobile application for monitoring greenhouse IoT sensors in real time, recording crop and farm development immutably on the blockchain, and featuring an integrated AI chatbot assistant.',
            technologies: ['Mobile App', 'IoT', 'Blockchain', 'AI Chatbot'],
            image: '../smartfarm_mobile.webp',
            liveLink: 'https://smartfarm.electratech.id'
        },
        {
            title: 'InsightPoll News & Opinion Portal Web',
            description: 'A modern web landing page integrated with a news and opinion portal, enabling users to publish, read, and engage with opinion articles in one centralized platform.',
            technologies: ['Web Platform', 'News Portal', 'Opinion Publishing'],
            image: '../insightpoll.webp',
            liveLink: 'https://insightpoll.id'
        },
        {
            title: 'Indramayu Mango Digital Cooperative & Export Traceability Web',
            description: 'A web platform built to digitalize the Indramayu mango cooperative, featuring orchard recording and blockchain-based traceability for export-grade mango products.',
            technologies: ['Web Platform', 'Blockchain', 'Supply Chain Traceability'],
            image: '../koperasidigital_web.webp',
            liveLink: 'https://mangga.electratech.id',
            githubLink: 'https://mangga.electratech.id'
        },
        {
            title: 'iCare Digital Cooperative & Mango Blockchain Traceability App',
            description: 'A digital cooperative mobile application for mango farmers that tracks end-to-end mango traceability from upstream to downstream using blockchain while digitizing cooperative operations.',
            technologies: ['Mobile App', 'Blockchain', 'Traceability', 'Digital Cooperative'],
            image: '../mobile_icare.webp',
            liveLink: 'https://mangga.electratech.id',
            githubLink: 'https://mangga.electratech.id'
        },
        {
            title: 'Mandala Centralized Talent Allocation Platform',
            description: 'A centralized web platform for outsourcing companies to manage and monitor talent allocation across client projects efficiently.',
            technologies: ['Web Platform', 'Talent Management', 'Resource Allocation'],
            image: '../mandala_web.webp',
            liveLink: 'https://demo-rsc-mngmnt.tujuhsembilan.com/'
        },
        {
            title: 'Mandala Mobile Project Allocation Companion App',
            description: 'A companion mobile application connected to Mandala Web that notifies and updates talents whenever they are allocated to a company project.',
            technologies: ['Mobile App', 'Project Allocation', 'Real-Time Sync'],
            image: '../mandalamobile.webp',
            liveLink: 'https://demo-rsc-mngmnt.tujuhsembilan.com/'
        },
        {
            title: 'Padepokan 79 Employee Time Tracking Mobile App',
            description: 'An employee time-tracking mobile application developed for Padepokan Tujuh Sembilan to record daily working hours and maintain accurate employee work history.',
            technologies: ['Mobile App', 'Time Tracking', 'Work History'],
            image: '../mobileclockify.webp'
        },
        {
            title: 'NextTalent Centralized End-to-End Recruitment Platform',
            description: 'A centralized recruitment web platform for Padepokan Tujuh Sembilan covering administration, AI interviews, HR interviews, technical assessments, commitment letters, background checking, and final onboarding.',
            technologies: ['Web Platform', 'Recruitment', 'AI Interview', 'Assessment'],
            image: '../nexttalent.webp',
            liveLink: 'https://next-talent.tujuhsembilan.com/'
        }
    ];

    const certificates = [
        {
            title: 'React Native with TypeScript',
            issuer: 'MySkill',
            description: 'Learned to build cross-platform mobile applications using React Native integrated with TypeScript for robust type-safety and better developer experience.',
            image: '../reactnative.webp',
            link: 'https://myskill.id/'
        },
        {
            title: 'AWS Academy Cloud Developing',
            issuer: 'AWS Academy',
            description: 'Acquired technical expertise in developing, deploying, and maintaining applications on the AWS platform, focusing on cloud architecture and best practices.',
            image: '../aws.webp',
            link: 'https://aws.amazon.com/id/training/awsacademy/'
        },
        {
            title: 'Fundamental Junior Web Developer',
            issuer: 'Komdigi',
            description: 'Certified by Digitalent Komdigi for demonstrating fundamental skills in web development, including front-end styling and back-end logic implementation.',
            image: '../juniorwebdeveloper.webp',
            link: 'https://digitalent.komdigi.go.id/'
        },
        {
            title: 'Micro Skill Programming',
            issuer: 'Komdigi',
            description: 'Completed intensive training focused on core programming logic, data structures, and algorithmic problem-solving techniques.',
            image: '../microjuniorprogramer.webp',
            link: 'https://digitalent.komdigi.go.id/'
        },
        {
            title: 'CSS Introduction',
            issuer: 'MySkill',
            description: 'Mastered the fundamentals of web styling, including layouts, Flexbox, Grid, and responsive design principles to create visually appealing interfaces.',
            image: '../css.webp',
            link: 'https://myskill.id'
        },
        {
            title: 'IoT for Industry',
            issuer: 'MySkill',
            description: 'Explored the implementation of Internet of Things (IoT) in industrial contexts, covering sensors, connectivity protocols, and data monitoring systems.',
            image: '../iot.webp',
            link: 'https://myskill.id'
        },
        {
            title: 'Project Management',
            issuer: 'Dicoding',
            description: 'Understanding the software development life cycle (SDLC), project planning, and collaborative tools to manage tech projects effectively.',
            image: '../manpro.webp',
            link: 'https://www.dicoding.com/'
        },
        {
            title: 'UI UX Design',
            issuer: 'MySkill',
            description: 'Learned the principles of user-centered design, wireframing, and prototyping to create intuitive and engaging digital product experiences.',
            image: '../uiux.webp',
            link: 'https://myskill.id'
        }
    ];
    return (
        <section id="projects" className={`py-20 px-6 transition-colors duration-700 ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className={`text-4xl lg:text-5xl font-bold mb-4 transition-all duration-700 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Portfolio <span className={`text-transparent bg-clip-text bg-gradient-to-r transition-all duration-700 ${darkMode ? 'from-purple-400 to-orange-400' : 'from-orange-500 to-purple-600'}`}>Showcase</span>
                    </h2>
                    <p className={`text-lg mb-8 transition-all duration-700 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        Explore my journey through projects, certifications, and technical expertise
                    </p>
                    <div className={`w-24 h-1 bg-gradient-to-r mx-auto rounded-full transition-all duration-700 ${darkMode ? 'from-purple-400 to-orange-400' : 'from-orange-500 to-purple-600'}`}></div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center mb-12"
                >
                    <div className={`flex flex-wrap justify-center gap-2 p-2 rounded-lg max-w-full overflow-x-auto transition-colors duration-700 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                        <button
                            onClick={() => setActiveTab('projects')}
                            className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all duration-500 text-sm sm:text-base ${activeTab === 'projects'
                                ? `bg-gradient-to-r ${darkMode ? 'from-purple-500 to-orange-500' : 'from-orange-500 to-purple-600'} text-white shadow-lg`
                                : `${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200'}`
                                }`}
                        >
                            <Code size={18} className="sm:w-5 sm:h-5" />
                            <span className="whitespace-nowrap">Projects</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('certificates')}
                            className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all duration-500 text-sm sm:text-base ${activeTab === 'certificates'
                                ? `bg-gradient-to-r ${darkMode ? 'from-purple-500 to-orange-500' : 'from-orange-500 to-purple-600'} text-white shadow-lg`
                                : `${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200'}`
                                }`}
                        >
                            <Award size={18} className="sm:w-5 sm:h-5" />
                            <span className="whitespace-nowrap">Certificates</span>
                        </button>
                    </div>
                </motion.div>

                {activeTab === 'projects' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
                                className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'} group`}
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>

                                <div className="p-4 sm:p-6">
                                    <h3 className={`text-lg sm:text-xl font-bold mb-3 transition-all duration-700 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        {project.title}
                                    </h3>
                                    <p className={`text-sm mb-4 transition-all duration-700 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech, techIndex) => (
                                            <span
                                                key={techIndex}
                                                className="px-2 sm:px-3 py-1 text-xs font-medium bg-gradient-to-r from-orange-500 to-purple-600 text-white rounded-full"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                                        <button
                                            onClick={() => {
                                                setSelectedItem(project);
                                                setShowModal(true);
                                            }}
                                            className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-500 text-sm ${darkMode ? 'text-orange-400 hover:text-orange-300' : 'text-purple-600 hover:text-purple-700'}`}
                                        >
                                            <Layers size={16} />
                                            <span>View Details</span>
                                        </button>
                                        {project.githubLink && (
                                            <a
                                                href={project.githubLink}
                                                className={`flex items-center justify-center sm:justify-start space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-500 text-sm ${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
                                            >
                                                <Github size={16} />
                                                <span>Code</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {activeTab === 'certificates' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {certificates.map((cert, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
                                className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${darkMode ? 'bg-gray-800 hover:bg-gray-700 border-gray-700' : 'bg-white hover:bg-gray-50 border-gray-100'} group border`}
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>

                                <div className="p-6">
                                    <h3 className={`text-xl font-bold mb-2 transition-all duration-700 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        {cert.title}
                                    </h3>
                                    <p className={`text-sm font-medium mb-3 transition-all duration-700 ${darkMode ? 'text-orange-400' : 'text-purple-600'}`}>
                                        Issued by {cert.issuer}
                                    </p>
                                    <p className={`text-sm mb-4 transition-all duration-700 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {cert.description}
                                    </p>

                                    <button
                                        onClick={() => {
                                            setSelectedItem(cert);
                                            setShowModal(true);
                                        }}
                                        className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors bg-gradient-to-r from-orange-500 to-purple-600 text-white hover:shadow-lg`}
                                    >
                                        <Award size={16} />
                                        <span>View Details</span>
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {showModal && selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className={`relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl transition-all duration-700 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setShowModal(false)}
                                className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
                            >
                                ✕
                            </button>

                            <div className="p-6">
                                <img
                                    src={selectedItem.image}
                                    alt={selectedItem.title}
                                    className="w-full h-64 object-cover rounded-xl mb-6"
                                />

                                <h3 className={`text-2xl font-bold mb-4 transition-all duration-700 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {selectedItem.title}
                                </h3>

                                {selectedItem.issuer && (
                                    <p className={`text-lg font-medium mb-4 transition-all duration-700 ${darkMode ? 'text-orange-400' : 'text-purple-600'}`}>
                                        Issued by {selectedItem.issuer}
                                    </p>
                                )}

                                <p className={`text-base mb-6 transition-all duration-700 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {selectedItem.description}
                                </p>

                                {selectedItem.technologies && (
                                    <div className="mb-6">
                                        <h4 className={`text-lg font-semibold mb-3 transition-all duration-700 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                            Technologies Used
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedItem.technologies.map((tech, techIndex) => (
                                                <span
                                                    key={techIndex}
                                                    className="px-3 py-1 text-sm font-medium bg-gradient-to-r from-orange-500 to-purple-600 text-white rounded-full"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {(selectedItem.liveLink || selectedItem.githubLink) && (
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        {selectedItem.liveLink && (
                                            <a
                                                href={selectedItem.liveLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-500 text-sm ${darkMode ? 'text-orange-400 hover:text-orange-300' : 'text-purple-600 hover:text-purple-700'}`}
                                            >
                                                <ExternalLink size={18} />
                                                <span>Live Demo</span>
                                            </a>
                                        )}
                                        {selectedItem.githubLink && (
                                            <a
                                                href={selectedItem.githubLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-500 text-sm ${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
                                            >
                                                <Github size={18} />
                                                <span>View Code</span>
                                            </a>
                                        )}
                                    </div>
                                )}

                                {selectedItem.link && (
                                    <a
                                        href={selectedItem.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-500 bg-gradient-to-r ${darkMode ? 'from-purple-600 to-orange-500' : 'from-orange-500 to-purple-600'} text-white hover:shadow-lg`}
                                    >
                                        <Award size={18} />
                                        <span>View Certificate</span>
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default Projects;
