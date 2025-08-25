import React, { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      id: 1,
      src: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Musculation",
      caption: "Force et détermination"
    },
    {
      id: 2,
      src: "https://images.pexels.com/photos/3076509/pexels-photo-3076509.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Cardio",
      caption: "Endurance et persévérance"
    },
    {
      id: 3,
      src: "https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Yoga",
      caption: "Équilibre et sérénité"
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Musculation",
      caption: "Puissance et concentration"
    },
    {
      id: 5,
      src: "https://images.pexels.com/photos/4162492/pexels-photo-4162492.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Fitness",
      caption: "Énergie et motivation"
    },
    {
      id: 6,
      src: "https://images.pexels.com/photos/3822692/pexels-photo-3822692.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Yoga",
      caption: "Flexibilité et grâce"
    },
    {
      id: 7,
      src: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Fitness",
      caption: "Détermination féminine"
    },
    {
      id: 8,
      src: "https://images.pexels.com/photos/1300526/pexels-photo-1300526.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Musculation",
      caption: "Force masculine"
    },
    {
      id: 9,
      src: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Cardio",
      caption: "Effort et récompense"
    },
    {
      id: 10,
      src: "https://images.pexels.com/photos/3822711/pexels-photo-3822711.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Yoga",
      caption: "Paix intérieure"
    },
    {
      id: 11,
      src: "https://images.pexels.com/photos/3823489/pexels-photo-3823489.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Fitness",
      caption: "Transformation personnelle"
    },
    {
      id: 12,
      src: "https://images.pexels.com/photos/3757334/pexels-photo-3757334.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Cardio",
      caption: "Dépassement de soi"
    }
  ];

  const motivationalQuotes = [
    "La seule mauvaise séance d'entraînement est celle que vous n'avez pas faite.",
    "Votre corps peut le faire. C'est votre esprit qu'il faut convaincre.",
    "Champions train, losers complain.",
    "La force ne vient pas de la capacité physique, elle vient d'une volonté invincible.",
    "Ne limitez pas vos défis, défiez vos limites.",
    "La sueur d'aujourd'hui est la force de demain."
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Galerie <span className="text-black">Inspirante</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Des images motivantes pour nourrir votre détermination et vous accompagner dans votre parcours fitness
          </p>
        </div>
      </section>

      {/* Motivational Quote */}
      <section className="py-12 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <blockquote className="text-2xl italic font-light">
            "{motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]}"
          </blockquote>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((image, index) => (
              <div 
                key={image.id} 
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer transform transition-all hover:scale-105"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.caption}
                  className="w-full h-64 object-cover group-hover:brightness-75 transition-all"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all">
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block bg-yellow-400 text-black px-2 py-1 rounded text-xs font-semibold mb-2">
                      {image.category}
                    </span>
                    <p className="text-white font-semibold">{image.caption}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Catégories d'<span className="text-red-600">Inspiration</span>
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">M</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Musculation</h3>
              <p className="text-gray-600">Images de force et de détermination</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-black">C</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Cardio</h3>
              <p className="text-gray-600">Endurance et persévérance</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">Y</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Yoga</h3>
              <p className="text-gray-600">Équilibre et sérénité</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">F</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Fitness</h3>
              <p className="text-gray-600">Transformation personnelle</p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage}
              alt="Image agrandie"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;