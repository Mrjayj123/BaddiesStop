// products.js
const images = import.meta.glob('./assets/*.{png,jpg,jpeg,webp}', { eager: true });

const getImageUrl = (name) => {
  const path = `./assets/${name}`;
  return images[path]?.default || ''; 
};

export const products = [
  {
    id: 1,
    name: "Midnight Satin Mini Dress",
    price: 55,
    description: "Perfect for a night out.",
    image: getImageUrl('dress.jpeg')
  }
  ,{
    id: 2,
    name: 'Blue Fire Dress',
    price: 65,
    description: 'A fiery statement piece.',
    image: getImageUrl('/home/jay_joel/BaddiesStop/Baddies-stop/src/assets/images/images/WhatsApp Image 2026-05-05 at 20.21.03 (1).jpeg')
  }

];