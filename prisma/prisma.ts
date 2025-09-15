// import { PrismaClient } from "@prisma/client";
// const prisma = new PrismaClient();

// async function main() {
// //   const allSkills = await prisma.skill.findMany();
// //   console.log(allSkills);
// }

// main()
//   .catch((e: any) => {
//     console.error(e);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
import { PrismaClient } from "@prisma/client/edge";
import { withAccelerate } from "@prisma/extension-accelerate";

const prisma = new PrismaClient().$extends(withAccelerate());
prisma.skill
  .create({
    data: {
      name: "TypeScript",
      description: "A superset of JavaScript that adds static types.",
      URL: "https://www.typescriptlang.org/",
      image:
        "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
    },
  })
  .then((skill: any) => {
    console.log(skill);
  });

// prisma.skill.findMany().then((skills: any) => {
//   console.log(skills);
// });
