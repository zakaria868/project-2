import React from 'react';
import { motion } from 'framer-motion';

function Portofolio() {
    // انيميشن سريع للعنوان
    const titleVariants = {
        hidden: { 
            y: -50, 
            opacity: 0,
            scale: 0.8 
        },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 200,
                damping: 15,
                duration: 0.5
            }
        }
    };

    // انيميشن سريع للعناصر
    const itemVariants = {
        hidden: { 
            y: 50, 
            opacity: 0,
            scale: 0.9 
        },
        visible: (custom) => ({
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 250,
                damping: 15,
                delay: custom * 0.08, // تأخير أقل للسرعة
                duration: 0.4
            }
        }),
        hover: {
            y: -10,
            scale: 1.05,
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 15,
                duration: 0.2
            }
        }
    };

    // انيميشن سريع للصورة داخل العنصر
    const imageVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.3,
                ease: "easeOut"
            }
        },
        hover: {
            scale: 1.1,
            transition: {
                duration: 0.2
            }
        }
    };

    // انيميشن سريع للمحتوى المخفي
    const hiddenContentVariants = {
        hover: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.2
            }
        }
    };

    return (
        <div>
            <div id="portfolio" className="our-portfolio section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <motion.div 
                                className="section-heading"
                                variants={titleVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                <motion.h2
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.3, delay: 0.1 }}
                                >
                                    See What Our Agency <em>Offers</em> &amp; What We <span>Provide</span>
                                </motion.h2>
                            </motion.div>
                        </div>
                    </div>
                    <div className="row">
                        {/* العنصر 1 */}
                        <div className="col-lg-3 col-sm-6">
                            <motion.a 
                                href="#"
                                whileTap={{ scale: 0.95 }}
                            >
                                <motion.div 
                                    className="item"
                                    variants={itemVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    whileHover="hover"
                                    custom={0}
                                >
                                    <motion.div 
                                        className="hidden-content"
                                        initial={{ opacity: 0, y: 20 }}
                                        variants={hiddenContentVariants}
                                    >
                                        <h4>SEO Analysis</h4>
                                        <p>Lorem ipsum dolor sit ameti ctetur aoi adipiscing eto.</p>
                                    </motion.div>
                                    <div className="showed-content">
                                        <motion.img 
                                            src="assets/images/portfolio-image.png" 
                                            alt=""
                                            variants={imageVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            whileHover="hover"
                                        />
                                    </div>
                                </motion.div>
                            </motion.a>
                        </div>
                        
                        {/* العنصر 2 */}
                        <div className="col-lg-3 col-sm-6">
                            <motion.a 
                                href="#"
                                whileTap={{ scale: 0.95 }}
                            >
                                <motion.div 
                                    className="item"
                                    variants={itemVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    whileHover="hover"
                                    custom={1}
                                >
                                    <motion.div 
                                        className="hidden-content"
                                        initial={{ opacity: 0, y: 20 }}
                                        variants={hiddenContentVariants}
                                    >
                                        <h4>Website Reporting</h4>
                                        <p>Lorem ipsum dolor sit ameti ctetur aoi adipiscing eto.</p>
                                    </motion.div>
                                    <div className="showed-content">
                                        <motion.img 
                                            src="assets/images/portfolio-image.png" 
                                            alt=""
                                            variants={imageVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            whileHover="hover"
                                        />
                                    </div>
                                </motion.div>
                            </motion.a>
                        </div>
                        
                        {/* العنصر 3 */}
                        <div className="col-lg-3 col-sm-6">
                            <motion.a 
                                href="#"
                                whileTap={{ scale: 0.95 }}
                            >
                                <motion.div 
                                    className="item"
                                    variants={itemVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    whileHover="hover"
                                    custom={2}
                                >
                                    <motion.div 
                                        className="hidden-content"
                                        initial={{ opacity: 0, y: 20 }}
                                        variants={hiddenContentVariants}
                                    >
                                        <h4>Performance Tests</h4>
                                        <p>Lorem ipsum dolor sit ameti ctetur aoi adipiscing eto.</p>
                                    </motion.div>
                                    <div className="showed-content">
                                        <motion.img 
                                            src="assets/images/portfolio-image.png" 
                                            alt=""
                                            variants={imageVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            whileHover="hover"
                                        />
                                    </div>
                                </motion.div>
                            </motion.a>
                        </div>
                        
                        {/* العنصر 4 */}
                        <div className="col-lg-3 col-sm-6">
                            <motion.a 
                                href="#"
                                whileTap={{ scale: 0.95 }}
                            >
                                <motion.div 
                                    className="item"
                                    variants={itemVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    whileHover="hover"
                                    custom={3}
                                >
                                    <motion.div 
                                        className="hidden-content"
                                        initial={{ opacity: 0, y: 20 }}
                                        variants={hiddenContentVariants}
                                    >
                                        <h4>Data Analysis</h4>
                                        <p>Lorem ipsum dolor sit ameti ctetur aoi adipiscing eto.</p>
                                    </motion.div>
                                    <div className="showed-content">
                                        <motion.img 
                                            src="assets/images/portfolio-image.png" 
                                            alt=""
                                            variants={imageVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            whileHover="hover"
                                        />
                                    </div>
                                </motion.div>
                            </motion.a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Portofolio;