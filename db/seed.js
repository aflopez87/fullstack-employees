import db from "#db/client";
import { createEmployee } from "./queries/employees.js";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  try{
    
  // TODO
  // complete seedEmployees in db/seed.js to seed the 
  // database with at least 10 initial employees
  for (let i = 1; i <= 10; i++) {
    // create the object with the necessary properties
    const employee = {
      // generates an indexed name for each employee
      name: `Employee ${i}`,
      // generate a random birthday for each employee between 1950 and 2000 
      birthday: new Date(
        Math.floor(Math.random() * (2000 - 1950 + 1) + 1950), //Random year between 1950 and 2000
        Math.floor(Math.random() * 12), // Random month between January and December
        Math.floor(Math.random() * 28) + 1 // Random day between 1 and 28 to avoid different month lengths
      ),        
      salary: Math.floor(Math.random() * 50000) + 30000 // Random salary between $30,000 and $80,000
    };
    // call the createemplyee function with the newly created object and wait for it to complete
    await createEmployee(employee);
    console.log(`Seeded employee: ${employee.name}`);
  };
  }catch(err){
    console.error("Error seeding employees:", err);
  }
};

// Completed TODO