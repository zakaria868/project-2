import React from 'react';
import { motion } from 'framer-motion';

function Mainbanner() {
    return (
        <div>
            <div className="main-banner" id="top">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="row">
                                {/* الجزء الأيسر - يدخل من الشمال إلى اليمين */}
                                <motion.div 
                                    className="col-lg-6 align-self-center"
                                    initial={{ x: -100, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ 
                                        duration: 1, 
                                        delay: 0.5,
                                        ease: "easeOut"
                                    }}
                                >
                                    <motion.div 
                                        className="left-content header-text"
                                        initial={{ x: -50, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ 
                                            duration: 1, 
                                            delay: 1,
                                            ease: "easeOut"
                                        }}
                                    >
                                        <motion.h6
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ 
                                                duration: 0.6, 
                                                delay: 1.2 
                                            }}
                                        >
                                            Welcome to Space Dynamic
                                        </motion.h6>
                                        
                                        <motion.h2
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ 
                                                duration: 0.6, 
                                                delay: 1.4 
                                            }}
                                        >
                                            We Make <em>Digital Ideas</em> &amp; <span>SEO</span> Marketing
                                        </motion.h2>
                                        
                                        <motion.p
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ 
                                                duration: 0.6, 
                                                delay: 1.6 
                                            }}
                                        >
                                            Space Dynamic is a professional looking HTML template using a Bootstrap 5 (beta 2). This CSS template is free for you provided by <a rel="nofollow" href="https://templatemo.com/page/1" target="_parent">TemplateMo</a>.
                                        </motion.p>
                                        
                                        <motion.form 
                                            id="search" 
                                            action="#" 
                                            method="GET"
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ 
                                                duration: 0.6, 
                                                delay: 1.8 
                                            }}
                                        >
                                            <fieldset>
                                                <input type="address" name="address" className="email" placeholder="Your website URL..." autoComplete="on" required/>
                                            </fieldset>
                                            <fieldset>
                                                <motion.button 
                                                    type="submit" 
                                                    className="main-button"
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    Analyze Site
                                                </motion.button>
                                            </fieldset>
                                        </motion.form>
                                    </motion.div>
                                </motion.div>
                                
                                {/* الجزء الأيمن - يدخل من اليمين إلى الشمال */}
                                <motion.div 
                                    className="col-lg-6"
                                    initial={{ x: 100, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ 
                                        duration: 1, 
                                        delay: 0.5,
                                        ease: "easeOut"
                                    }}
                                >
                                    <motion.div 
                                        className="right-image"
                                        initial={{ x: 50, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ 
                                            duration: 1, 
                                            delay: 0.5,
                                            ease: "easeOut"
                                        }}
                                    >
                                        <motion.img 
                                            src="assets/images/banner-right-image.png" 
                                            alt="team meeting"
                                            initial={{ scale: 0.9, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ 
                                                duration: 0.8, 
                                                delay: 0.7,
                                                ease: "easeOut"
                                            }}
                                            whileHover={{ scale: 1.02 }}
                                        />
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Mainbanner;