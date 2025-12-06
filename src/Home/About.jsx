import React from 'react';
import { motion } from 'framer-motion';

function About() {
    // متغيرات الانيميشن الرئيسية
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    };

    const imageVariants = {
        hidden: { 
            x: -100, 
            opacity: 0,
            rotate: -10 
        },
        visible: {
            x: 0,
            opacity: 1,
            rotate: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12,
                duration: 1
            }
        },
        hover: {
            scale: 1.05,
            rotate: 2,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 10
            }
        }
    };

    const itemVariants = {
        hidden: { 
            y: 50, 
            opacity: 0,
            scale: 0.9 
        },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 150,
                damping: 12
            }
        },
        hover: {
            y: -5,
            scale: 1.03,
            boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.15)",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 10
            }
        }
    };

    const iconVariants = {
        hover: {
            rotate: 15,
            scale: 1.1,
            transition: {
                type: "spring",
                stiffness: 300
            }
        }
    };

    return (
        <div>
            <motion.div 
                id="about" 
                className="about-us section"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
            >
                <div className="container">
                    <motion.div 
                        className="row"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <div className="col-lg-4">
                            <motion.div 
                                className="left-image"
                                variants={imageVariants}
                                whileHover="hover"
                            >
                                <motion.img 
                                    src="assets/images/about-left-image.png" 
                                    alt="person graphic"
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 200 }}
                                />
                            </motion.div>
                        </div>
                        
                        <div className="col-lg-8 align-self-center">
                            <div className="services">
                                <div className="row">
                                    {/* Service Item 1 */}
                                    <div className="col-lg-6">
                                        <motion.div 
                                            className="item"
                                            variants={itemVariants}
                                            whileHover="hover"
                                            custom={0}
                                        >
                                            <motion.div 
                                                className="icon"
                                                variants={iconVariants}
                                            >
                                                <motion.img 
                                                    src="assets/images/service-icon-01.png" 
                                                    alt="reporting"
                                                    whileHover={{ scale: 1.2 }}
                                                />
                                            </motion.div>
                                            <div className="right-text">
                                                <motion.h4
                                                    initial={{ y: 20, opacity: 0 }}
                                                    whileInView={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: 0.1 }}
                                                >
                                                    Data Analysis
                                                </motion.h4>
                                                <motion.p
                                                    initial={{ y: 20, opacity: 0 }}
                                                    whileInView={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: 0.2 }}
                                                >
                                                    Lorem ipsum dolor sit amet, ctetur aoi adipiscing eliter
                                                </motion.p>
                                            </div>
                                        </motion.div>
                                    </div>
                                    
                                    {/* Service Item 2 */}
                                    <div className="col-lg-6">
                                        <motion.div 
                                            className="item"
                                            variants={itemVariants}
                                            whileHover="hover"
                                            custom={1}
                                        >
                                            <motion.div 
                                                className="icon"
                                                variants={iconVariants}
                                            >
                                                <motion.img 
                                                    src="assets/images/service-icon-02.png" 
                                                    alt=""
                                                    whileHover={{ scale: 1.2 }}
                                                />
                                            </motion.div>
                                            <div className="right-text">
                                                <motion.h4
                                                    initial={{ y: 20, opacity: 0 }}
                                                    whileInView={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: 0.3 }}
                                                >
                                                    Data Reporting
                                                </motion.h4>
                                                <motion.p
                                                    initial={{ y: 20, opacity: 0 }}
                                                    whileInView={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: 0.4 }}
                                                >
                                                    Lorem ipsum dolor sit amet, ctetur aoi adipiscing eliter
                                                </motion.p>
                                            </div>
                                        </motion.div>
                                    </div>
                                    
                                    {/* Service Item 3 */}
                                    <div className="col-lg-6">
                                        <motion.div 
                                            className="item"
                                            variants={itemVariants}
                                            whileHover="hover"
                                            custom={2}
                                        >
                                            <motion.div 
                                                className="icon"
                                                variants={iconVariants}
                                            >
                                                <motion.img 
                                                    src="assets/images/service-icon-03.png" 
                                                    alt=""
                                                    whileHover={{ scale: 1.2 }}
                                                />
                                            </motion.div>
                                            <div className="right-text">
                                                <motion.h4
                                                    initial={{ y: 20, opacity: 0 }}
                                                    whileInView={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: 0.5 }}
                                                >
                                                    Web Analytics
                                                </motion.h4>
                                                <motion.p
                                                    initial={{ y: 20, opacity: 0 }}
                                                    whileInView={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: 0.6 }}
                                                >
                                                    Lorem ipsum dolor sit amet, ctetur aoi adipiscing eliter
                                                </motion.p>
                                            </div>
                                        </motion.div>
                                    </div>
                                    
                                    {/* Service Item 4 */}
                                    <div className="col-lg-6">
                                        <motion.div 
                                            className="item"
                                            variants={itemVariants}
                                            whileHover="hover"
                                            custom={3}
                                        >
                                            <motion.div 
                                                className="icon"
                                                variants={iconVariants}
                                            >
                                                <motion.img 
                                                    src="assets/images/service-icon-04.png" 
                                                    alt=""
                                                    whileHover={{ scale: 1.2 }}
                                                />
                                            </motion.div>
                                            <div className="right-text">
                                                <motion.h4
                                                    initial={{ y: 20, opacity: 0 }}
                                                    whileInView={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: 0.7 }}
                                                >
                                                    SEO Suggestions
                                                </motion.h4>
                                                <motion.p
                                                    initial={{ y: 20, opacity: 0 }}
                                                    whileInView={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: 0.8 }}
                                                >
                                                    Lorem ipsum dolor sit amet, ctetur aoi adipiscing eliter
                                                </motion.p>
                                            </div>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}

export default About;