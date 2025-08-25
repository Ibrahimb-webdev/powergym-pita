import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Users, Calendar } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        preferredContact: 'email'
      });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-red-600" />,
      title: "Adresse",
      details: ["Power Gym Pita", "Centre-ville de Pita", "Guinée"],
      action: "Voir sur la carte"
    },
    {
      icon: <Phone className="w-6 h-6 text-red-600" />,
      title: "Téléphone",
      details: ["+224 xxx xxx xxx", "+224 yyy yyy yyy"],
      action: "Appeler maintenant"
    },
    {
      icon: <Mail className="w-6 h-6 text-red-600" />,
      title: "Email",
      details: ["contact@powergympita.com", "info@powergympita.com"],
      action: "Envoyer un email"
    },
    {
      icon: <Clock className="w-6 h-6 text-red-600" />,
      title: "Horaires",
      details: ["Lun-Ven: 6h-22h", "Sam-Dim: 8h-20h", "Jours fériés: 10h-18h"],
      action: "Voir planning détaillé"
    }
  ];

  const faqs = [
    {
      question: "Comment puis-je m'inscrire à Power Gym Pita ?",
      answer: "Vous pouvez vous inscrire directement en ligne via notre site web ou vous rendre à notre salle de sport au centre-ville de Pita. Notre équipe sera ravie de vous accueillir et de vous faire visiter nos installations."
    },
    {
      question: "Proposez-vous des cours d'essai gratuits ?",
      answer: "Oui ! Nous offrons une séance d'essai gratuite pour tous les nouveaux membres. Cela vous permet de découvrir nos équipements, rencontrer nos coachs et voir si notre environnement vous convient."
    },
    {
      question: "Les programmes en ligne sont-ils inclus dans l'abonnement ?",
      answer: "Absolument ! Tous nos abonnements incluent l'accès aux programmes en ligne, aux vidéos d'exercices et au suivi de progression via notre plateforme web."
    },
    {
      question: "Acceptez-vous les paiements échelonnés ?",
      answer: "Oui, nous proposons plusieurs options de paiement pour s'adapter à votre budget. Contactez-nous pour discuter des modalités qui vous conviennent le mieux."
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Contactez <span className="text-yellow-400">Power Gym Pita</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Une question ? Besoin de conseils ? Notre équipe est là pour vous accompagner dans votre parcours fitness
          </p>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-2">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    {info.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{info.title}</h3>
                <div className="space-y-1 mb-4">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600">{detail}</p>
                  ))}
                </div>
                <button className="text-red-600 hover:text-red-800 font-semibold text-sm transition-colors">
                  {info.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Envoyez-nous un <span className="text-red-600">Message</span>
              </h2>
              
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Envoyé !</h3>
                  <p className="text-gray-600 mb-4">
                    Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    Envoyer un Autre Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                        placeholder="Votre nom complet"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel +224 624-699-931, 662-504-069"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                        placeholder="+224 xxx xxx xxx"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Méthode de contact préférée
                      </label>
                      <select
                        name="preferredContact"
                        value={formData.preferredContact}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                      >
                        <option value="email">Email</option>
                        <option value="phone">Téléphone</option>
                        <option value="whatsapp">WhatsApp</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Sujet *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                    >
                      <option value="">Choisir un sujet</option>
                      <option value="inscription">Inscription / Abonnement</option>
                      <option value="programmes">Questions sur les programmes</option>
                      <option value="tarifs">Tarifs et modalités</option>
                      <option value="coaching">Coaching personnel</option>
                      <option value="technique">Support technique</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors resize-vertical"
                      placeholder="Décrivez votre demande en détail..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Envoi en cours...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Envoyer le Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-red-600 to-black text-white p-4">
                  <h3 className="text-xl font-semibold">Notre Localisation</h3>
                </div>
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <div className="text-center text-gray-600">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p className="font-semibold">Power Gym Pita</p>
                    <p>Centre-ville de Pita, Guinée</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Options */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Contactez-nous Rapidement</h3>
                <div className="space-y-3">
                  <a
                    href="tel:+224xxxxxxxxx"
                    className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">Appeler maintenant</span>
                  </a>
                  <a
                    href="mailto:contact@powergympita.com"
                    className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">Envoyer un email</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-700">Chat WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Questions <span className="text-red-600">Fréquentes</span>
            </h2>
            <p className="text-xl text-gray-600">
              Trouvez rapidement les réponses aux questions les plus posées
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Vous ne trouvez pas la réponse à votre question ?</p>
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all">
              Nous Contacter Directement
            </button>
          </div>
        </div>
      </section>

      {/* Team Availability */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Notre Équipe est <span className="text-yellow-400">Disponible</span>
            </h2>
            <p className="text-xl text-gray-300">
              Des professionnels à votre écoute pour répondre à toutes vos questions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Accueil & Information</h3>
              <p className="text-gray-300">Lun-Ven: 6h-22h</p>
              <p className="text-gray-300">Sam-Dim: 8h-20h</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Support En Ligne</h3>
              <p className="text-gray-300">Disponible 24/7</p>
              <p className="text-gray-300">Réponse sous 2h</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rendez-vous Coach</h3>
              <p className="text-gray-300">Sur appointment</p>
              <p className="text-gray-300">Gratuit pour membres</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;