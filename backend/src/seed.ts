import 'dotenv/config'
import { prisma } from "./lib/db";

const sampleAgents = [
  {
    name: "Rajesh Sharma",
    email: "rajesh.sharma@realestate.com",
    phone: "+977-9841234567",
    bio: "Senior property consultant with 10+ years experience in Kathmandu Valley real estate.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
  },
  {
    name: "Priya Thapa",
    email: "priya.thapa@realestate.com",
    phone: "+977-9851234567",
    bio: "Specialist in luxury properties and investment real estate across Nepal.",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
  },
  {
    name: "Amit Gurung",
    email: "amit.gurung@realestate.com",
    phone: "+977-9861234567",
    bio: "Expert in commercial and residential properties in Pokhara and surrounding areas.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
  },
];

const sampleProperties = [
  {
    title: "Luxury Villa with Mountain View",
    description: "Stunning 5-bedroom luxury villa featuring panoramic Himalayan views, infinity pool, home theater, and smart home technology. Located in the prestigious Maharajgunj area with 24/7 security.",
    price: 2500000,
    location: "Maharajgunj, Kathmandu",
    bedrooms: 5,
    bathrooms: 5,
    squareFeet: 6500,
    imageUrl: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&h=400&fit=crop",
  },
  {
    title: "Modern Lakeside Apartment",
    description: "Breathtaking 3-bedroom apartment with direct Phewa Lake views. Features floor-to-ceiling windows, modern kitchen, rooftop terrace, and premium finishes throughout.",
    price: 480000,
    location: "Lakeside, Pokhara",
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 2200,
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",
  },
  {
    title: "Contemporary Garden House",
    description: "Elegant 4-bedroom house surrounded by lush gardens in a quiet neighborhood. Features a spacious living area, modern kitchen, home office, and a beautiful outdoor entertaining space.",
    price: 750000,
    location: "Jhamsikhel, Lalitpur",
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 3800,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
  },
  {
    title: "Penthouse with City Panorama",
    description: "Exclusive top-floor penthouse with 360-degree city views. Features 3 bedrooms, designer interiors, private terrace, jacuzzi, and two dedicated parking spots in a prime location.",
    price: 1200000,
    location: "Durbarmarg, Kathmandu",
    bedrooms: 3,
    bathrooms: 3,
    squareFeet: 3200,
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop",
  },
  {
    title: "Jungle Resort Style Villa",
    description: "Unique 6-bedroom villa designed in resort style surrounded by Chitwan jungle. Features private pool, outdoor dining, bonfire area, and direct access to nature trails.",
    price: 950000,
    location: "Sauraha, Chitwan",
    bedrooms: 6,
    bathrooms: 4,
    squareFeet: 5200,
    imageUrl: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&h=400&fit=crop",
  },
  {
    title: "Cozy Mountain Retreat",
    description: "Charming 3-bedroom stone cottage perched at 2000m altitude with breathtaking Himalayan sunrise views. Features fireplace, wooden interiors, and a wrap-around viewing deck.",
    price: 380000,
    location: "Nagarkot, Bhaktapur",
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1800,
    imageUrl: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&h=400&fit=crop",
  },
  {
    title: "Smart City Apartment",
    description: "Ultra-modern 2-bedroom smart apartment in the heart of the city. Fully automated lighting, climate control, security systems. Walking distance to malls, restaurants, and offices.",
    price: 290000,
    location: "New Baneshwor, Kathmandu",
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1400,
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
  },
  {
    title: "Heritage Newari Mansion",
    description: "Beautifully restored 5-bedroom traditional Newari mansion with modern amenities. Original woodwork and courtyards preserved while integrating contemporary kitchen and bathrooms.",
    price: 1800000,
    location: "Bhaktapur Durbar Square Area",
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 5800,
    imageUrl: "https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?w=600&h=400&fit=crop",
  },
  {
    title: "Riverside Luxury Bungalow",
    description: "Spectacular 4-bedroom bungalow on the banks of Seti River. Features private river access, infinity pool, large garden, outdoor kitchen, and stunning mountain backdrop.",
    price: 870000,
    location: "Prithvi Chowk, Pokhara",
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 4100,
    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
  },
  {
    title: "Minimalist Studio Loft",
    description: "Beautifully designed studio loft with high ceilings, exposed brick walls, and premium finishes. Perfect for young professionals. Includes co-working space and rooftop gym access.",
    price: 145000,
    location: "Thamel, Kathmandu",
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 750,
    imageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=600&h=400&fit=crop",
  },
  {
    title: "Eco-Friendly Green Home",
    description: "Sustainable 4-bedroom home with solar panels, rainwater harvesting, organic garden, and energy-efficient design. LEED certified with zero carbon footprint.",
    price: 620000,
    location: "Godavari, Lalitpur",
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 3000,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  },
  {
    title: "Golf Course Villa",
    description: "Premium 5-bedroom villa overlooking the Gokarna Golf Course. Features private pool, home gym, wine cellar, and direct golf course access from the backyard.",
    price: 3200000,
    location: "Gokarna, Kathmandu",
    bedrooms: 5,
    bathrooms: 5,
    squareFeet: 7200,
    imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop",
  },
];

async function seed() {
  try {
    console.log("Starting database seeding...");

    // Clear existing data in correct order
    await prisma.favorite.deleteMany({});
    await prisma.property.deleteMany({});
    await prisma.agent.deleteMany({});
    await prisma.user.deleteMany({});

    console.log("Cleared existing data");

    // Create agents
    const createdAgents = [];
    for (const agent of sampleAgents) {
      const created = await prisma.agent.create({ data: agent });
      createdAgents.push(created);
      console.log(`Created agent: ${created.name}`);
    }

    // Create properties and assign agents
    for (let i = 0; i < sampleProperties.length; i++) {
      const agent = createdAgents[i % createdAgents.length];
      const created = await prisma.property.create({
        data: {
          ...sampleProperties[i],
          agentId: agent.id,
        },
      });
      console.log(`Created property: ${created.title}`);
    }

    console.log("\nSeeding completed!");
    console.log(`${sampleProperties.length} properties created`);
    console.log(`${sampleAgents.length} agents created`);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();