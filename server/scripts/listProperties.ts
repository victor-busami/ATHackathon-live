import { prisma } from '../lib/prisma';

const main = async () => {
  try {
    const props = await prisma.property.findMany({ orderBy: { id: 'asc' } });
    console.log('Properties count:', props.length);
    console.log(JSON.stringify(props, null, 2));
  } catch (err) {
    console.error('Error listing properties:', err);
  } finally {
    await prisma.$disconnect();
  }
};

main();
