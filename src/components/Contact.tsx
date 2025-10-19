import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Custom validation with SweetAlert
    if (!formData.name.trim()) {
      await Swal.fire({
        icon: "warning",
        title: "Name Required",
        text: "Please enter your name",
        confirmButtonColor: "#1034a6",
        confirmButtonText: "OK",
        customClass: {
          popup: "swal-popup-custom",
          title: "swal-title-custom",
          htmlContainer: "swal-content-custom",
        },
      });
      return;
    }

    if (!formData.email.trim()) {
      await Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your email address",
        confirmButtonColor: "#1034a6",
        confirmButtonText: "OK",
        customClass: {
          popup: "swal-popup-custom",
          title: "swal-title-custom",
          htmlContainer: "swal-content-custom",
        },
      });
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      await Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please enter a valid email address",
        confirmButtonColor: "#1034a6",
        confirmButtonText: "OK",
        customClass: {
          popup: "swal-popup-custom",
          title: "swal-title-custom",
          htmlContainer: "swal-content-custom",
        },
      });
      return;
    }

    if (!formData.message.trim()) {
      await Swal.fire({
        icon: "warning",
        title: "Message Required",
        text: "Please enter your message",
        confirmButtonColor: "#1034a6",
        confirmButtonText: "OK",
        customClass: {
          popup: "swal-popup-custom",
          title: "swal-title-custom",
          htmlContainer: "swal-content-custom",
        },
      });
      return;
    }

    setIsSubmitting(true);

    // Show loading alert
    Swal.fire({
      title: "Sending Message...",
      text: "Please wait while we send your message",
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
      customClass: {
        popup: "swal-popup-custom",
        title: "swal-title-custom",
        htmlContainer: "swal-content-custom",
      },
    });

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Close loading alert
      Swal.close();

      // Show success alert
      await Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "Thank you for your message. I will get back to you soon!",
        confirmButtonColor: "#1034a6",
        confirmButtonText: "Great!",
        customClass: {
          popup: "swal-popup-custom",
          title: "swal-title-custom",
          htmlContainer: "swal-content-custom",
        },
      });

      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      // Close loading alert
      Swal.close();

      // Show error alert
      await Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "Something went wrong. Please try again later.",
        confirmButtonColor: "#1034a6",
        confirmButtonText: "Try Again",
        customClass: {
          popup: "swal-popup-custom",
          title: "swal-title-custom",
          htmlContainer: "swal-content-custom",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "github",
      icon: "fab fa-github",
      url: "https://github.com/mohamedramadandev1",
      color: "hover:text-gray-900 dark:hover:text-white",
    },
    {
      name: "linkedin",
      icon: "fab fa-linkedin",
      url: "https://linkedin.com/in/mohamedramadan",
      color: "hover:text-blue-600",
    },
    {
      name: "gmail",
      icon: "fas fa-envelope",
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=mohammed.ramadan.dev@gmail.com&su=Hello%20from%20Portfolio&body=Hi%20Mohamed,%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20get%20in%20touch.%0A%0ABest%20regards,",
      color: "hover:text-red-500",
    },
    {
      name: "whatsapp",
      icon: "fab fa-whatsapp",
      url: "https://wa.me/201124503261",
      color: "hover:text-green-500",
    },
    {
      name: "facebook",
      icon: "fab fa-facebook",
      url: "https://facebook.com/mohamedramadan",
      color: "hover:text-blue-600",
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-egyptian-100 dark:bg-egyptian-900/20 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-egyptian-200 dark:bg-egyptian-800/20 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-egyptian-300 dark:bg-egyptian-700/10 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          {/* Enhanced Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <motion.div
              className="inline-flex items-center space-x-3 rtl:space-x-reverse mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-egyptian-600 to-egyptian-800 rounded-xl flex items-center justify-center shadow-lg">
                <i className="fas fa-envelope text-white text-lg"></i>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 via-egyptian-600 to-gray-900 dark:from-white dark:via-egyptian-400 dark:to-white bg-clip-text text-transparent">
                {t("contact.title")}
              </h2>
            </motion.div>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              {t("contact.subtitle")}
            </p>
            <motion.div
              className="w-32 h-1 bg-gradient-to-r from-egyptian-500 via-egyptian-600 to-egyptian-700 mx-auto rounded-full shadow-lg"
              whileHover={{ scaleX: 1.2 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Enhanced Contact Form */}
            <motion.div variants={itemVariants}>
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(16, 52, 166, 0.1)",
                }}
              >
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <motion.label
                      htmlFor="name"
                      className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3"
                      whileHover={{ scale: 1.02 }}
                    >
                      {t("contact.form.name")}
                    </motion.label>
                    <div className="relative">
                      <motion.input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        required
                        whileFocus={{ scale: 1.02 }}
                        className={`w-full px-6 py-5 border-2 rounded-2xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300 text-lg ${
                          focusedField === "name"
                            ? "border-egyptian-500 ring-4 ring-egyptian-500/20 shadow-lg"
                            : "border-gray-300 dark:border-gray-600 hover:border-egyptian-400 hover:shadow-md"
                        }`}
                        placeholder="Your Name"
                      />
                      <motion.div
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-egyptian-500/10 to-egyptian-600/10 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: focusedField === "name" ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                      {/* Focus indicator */}
                      <motion.div
                        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-egyptian-500 to-egyptian-600 rounded-full"
                        initial={{ width: 0 }}
                        animate={{
                          width: focusedField === "name" ? "100%" : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
                    >
                      {t("contact.form.email")}
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`w-full px-4 py-4 border-2 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300 ${
                          focusedField === "email"
                            ? "border-egyptian-500 ring-4 ring-egyptian-500/20"
                            : "border-gray-300 dark:border-gray-600 hover:border-egyptian-400"
                        }`}
                        placeholder="your.email@example.com"
                      />
                      <motion.div
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-egyptian-500/10 to-egyptian-600/10 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: focusedField === "email" ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
                    >
                      {t("contact.form.message")}
                    </label>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        required
                        rows={5}
                        className={`w-full px-4 py-4 border-2 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300 resize-none ${
                          focusedField === "message"
                            ? "border-egyptian-500 ring-4 ring-egyptian-500/20"
                            : "border-gray-300 dark:border-gray-600 hover:border-egyptian-400"
                        }`}
                        placeholder="Your Message"
                      />
                      <motion.div
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-egyptian-500/10 to-egyptian-600/10 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: focusedField === "message" ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      y: -2,
                      boxShadow: "0 15px 35px rgba(16, 52, 166, 0.3)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-5 bg-gradient-to-r from-egyptian-600 to-egyptian-700 hover:from-egyptian-700 hover:to-egyptian-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-2xl transition-all duration-300 flex items-center justify-center space-x-3 rtl:space-x-reverse relative overflow-hidden group shadow-xl"
                  >
                    {/* Animated background */}
                    <motion.div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    {isSubmitting ? (
                      <>
                        <motion.i
                          className="fas fa-spinner fa-spin text-xl relative z-10"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        <span className="relative z-10 text-lg">
                          {t("contact.form.sending")}
                        </span>
                      </>
                    ) : (
                      <>
                        <motion.i
                          className="fas fa-paper-plane text-xl relative z-10"
                          whileHover={{ y: -2, rotate: 15 }}
                          transition={{ duration: 0.2 }}
                        />
                        <span className="relative z-10 text-lg">
                          {t("contact.form.send")}
                        </span>
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>

            {/* Contact Info & Social Links */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Contact Info */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  {t("contact.getInTouch")}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <i className="fas fa-envelope text-egyptian-600 dark:text-egyptian-400"></i>
                    <span className="text-gray-700 dark:text-gray-300">
                      mohammed.ramadan.dev@gmail.com
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <i className="fas fa-phone text-egyptian-600 dark:text-egyptian-400"></i>
                    <span className="text-gray-700 dark:text-gray-300">
                      +20 112 450 3261
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <i className="fas fa-map-marker-alt text-egyptian-600 dark:text-egyptian-400"></i>
                    <span className="text-gray-700 dark:text-gray-300">
                      Cairo, Egypt
                    </span>
                  </div>
                </div>
              </div>

              {/* Enhanced Social Links */}
              <motion.div
                className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(16, 52, 166, 0.1)",
                }}
              >
                <motion.h3
                  className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center space-x-3 rtl:space-x-reverse"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-egyptian-600 to-egyptian-800 rounded-lg flex items-center justify-center">
                    <i className="fas fa-share-alt text-white text-sm"></i>
                  </div>
                  <span>{t("contact.followMe")}</span>
                </motion.h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      whileHover={{
                        scale: 1.1,
                        y: -5,
                        boxShadow: "0 15px 35px rgba(16, 52, 166, 0.2)",
                      }}
                      whileTap={{ scale: 0.9 }}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full h-16 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-2xl flex items-center justify-center text-gray-600 dark:text-gray-400 ${social.color} transition-all duration-300 relative overflow-hidden group shadow-lg`}
                      title={t(`contact.social.${social.name}`)}
                    >
                      <motion.div className="absolute inset-0 bg-gradient-to-r from-egyptian-500/10 to-egyptian-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <motion.i
                        className={`${social.icon} text-2xl relative z-10`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      />
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Availability Status */}
              <div className="bg-gradient-to-r from-egyptian-50 to-egyptian-100 dark:from-egyptian-900/20 dark:to-egyptian-800/20 rounded-xl p-6">
                <div className="flex items-center space-x-3 rtl:space-x-reverse mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {t("contact.availableForWork")}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {t("contact.availableDescription")}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
