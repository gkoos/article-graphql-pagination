import prisma from '../src/db.js';

const TOTAL_PRODUCTS = 500000;
const BATCH_SIZE = 1000;

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Food', 'Beauty'];

function generateProduct(index) {
  return {
    name: `Product ${index}`,
    description: `This is a detailed description for product ${index}. It contains information about features, benefits, and specifications.`,
    price: Math.random() * 1000 + 10,
    category: categories[index % categories.length],
    sku: `SKU-${String(index).padStart(6, '0')}`
  };
}

async function seed() {
  console.log('Starting database seeding...');
  
  // Clear existing data
  await prisma.product.deleteMany({});
  console.log('Cleared existing products');

  // Generate and insert products in batches
  for (let i = 0; i < TOTAL_PRODUCTS; i += BATCH_SIZE) {
    const products = [];
    const end = Math.min(i + BATCH_SIZE, TOTAL_PRODUCTS);
    
    for (let j = i; j < end; j++) {
      products.push(generateProduct(j + 1));
    }
    
    await prisma.product.createMany({
      data: products
    });
    
    console.log(`Inserted products ${i + 1} to ${end}`);
  }
  
  const count = await prisma.product.count();
  console.log(`✅ Seeding complete! Total products: ${count}`);
}

seed()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
