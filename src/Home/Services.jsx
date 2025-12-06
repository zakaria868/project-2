import React from 'react';
import { motion } from 'framer-motion';

function Services() {
    // متغيرات الانيميشن للشريط التقدمي
    const progressBarVariants = {
        hidden: { width: 0 },
        visible: (width) => ({
            width: `${width}%`,
            transition: {
                duration: 1.5,
                delay: 0.5,
                ease: "easeOut"
            }
        })
    };

    // انيميشن للجزء الأيسر (الصورة)
    const leftSectionVariants = {
        hidden: { 
            x: -100, 
            opacity: 0,
            scale: 0.9 
        },
        visible: {
            x: 0,
            opacity: 1,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 80,
                damping: 15,
                duration: 1,
                delay: 0.3
            }
        },
        hover: {
            scale: 1.02,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 10
            }
        }
    };

    // انيميشن للجزء الأيمن (المحتوى)
    const rightSectionVariants = {
        hidden: { 
            x: 100, 
            opacity: 0,
            y: 20 
        },
        visible: {
            x: 0,
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 90,
                damping: 15,
                duration: 1,
                delay: 0.3
            }
        }
    };

    // انيميشن للعناصر الداخلية
    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: (custom) => ({
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                delay: custom * 0.1 + 0.5,
                ease: "easeOut"
            }
        })
    };

    return (
        <div>
            <div id="services" className="our-services section">
                <div className="container">
                    <div className="row">
                        {/* الجزء الأيسر - يدخل من اليسار إلى اليمين */}
                        <motion.div 
                            className="col-lg-6 align-self-center"
                            variants={leftSectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            whileHover="hover"
                        >
                            <motion.div 
                                className="left-image"
                                whileHover={{ scale: 1.03 }}
                                transition={{ type: "spring", stiffness: 200 }}
                            >
                                <motion.img 
                                    src="assets/images/services-left-image.png" 
                                    alt="services"
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    transition={{ 
                                        duration: 1, 
                                        delay: 0.4,
                                        ease: "easeOut" 
                                    }}
                                    viewport={{ once: true }}
                                />
                            </motion.div>
                        </motion.div>
                        
                        {/* الجزء الأيمن - يدخل من اليمين إلى اليسار */}
                        <motion.div 
                            className="col-lg-6"
                            variants={rightSectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <motion.div 
                                className="section-heading"
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                viewport={{ once: true }}
                            >
                                <motion.h2
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                >
                                    Grow your website with our <em>SEO</em> service &amp; <span>Project</span> Ideas
                                </motion.h2>
                                <motion.p
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.6 }}
                                >
                                    Space Dynamic HTML5 template is free to use for your website projects. However, you are not permitted to redistribute the template ZIP file on any CSS template collection websites. Please contact us for more information. Thank you for your kind cooperation.
                                </motion.p>
                            </motion.div>
                            
                            <div className="row">
                                {/* مهارة 1 */}
                                <div className="col-lg-12">
                                    <motion.div 
                                        className="first-bar progress-skill-bar"
                                        variants={itemVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        custom={0}
                                    >
                                        <motion.div 
                                            className="skill-header"
                                            initial={{ x: -20, opacity: 0 }}
                                            whileInView={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.7 }}
                                        >
                                            <h4>Website Analysis</h4>
                                            <span>84%</span>
                                        </motion.div>
                                        <div className="full-bar">
                                            <motion.div 
                                                className="filled-bar"
                                                custom={84}
                                                variants={progressBarVariants}
                                                initial="hidden"
                                                whileInView="visible"
                                                viewport={{ once: true }}
                                            />
                                        </div>
                                    </motion.div>
                                </div>
                                
                                {/* مهارة 2 */}
                                <div className="col-lg-12">
                                    <motion.div 
                                        className="second-bar progress-skill-bar"
                                        variants={itemVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        custom={1}
                                    >
                                        <motion.div 
                                            className="skill-header"
                                            initial={{ x: -20, opacity: 0 }}
                                            whileInView={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.8 }}
                                        >
                                            <h4>SEO Reports</h4>
                                            <span>88%</span>
                                        </motion.div>
                                        <div className="full-bar">
                                            <motion.div 
                                                className="filled-bar"
                                                custom={88}
                                                variants={progressBarVariants}
                                                initial="hidden"
                                                whileInView="visible"
                                                viewport={{ once: true }}
                                            />
                                        </div>
                                    </motion.div>
                                </div>
                                
                                {/* مهارة 3 */}
                                <div className="col-lg-12">
                                    <motion.div 
                                        className="third-bar progress-skill-bar"
                                        variants={itemVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        custom={2}
                                    >
                                        <motion.div 
                                            className="skill-header"
                                            initial={{ x: -20, opacity: 0 }}
                                            whileInView={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.9 }}
                                        >
                                            <h4>Page Optimizations</h4>
                                            <span>94%</span>
                                        </motion.div>
                                        <div className="full-bar">
                                            <motion.div 
                                                className="filled-bar"
                                                custom={94}
                                                variants={progressBarVariants}
                                                initial="hidden"
                                                whileInView="visible"
                                                viewport={{ once: true }}
                                            />
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Services;