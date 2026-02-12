"use server";

// Clerk
import { currentUser } from "@clerk/nextjs/server";

// DB
import { db } from "@/lib/db";

// Type strict mais correct pour l’upsert
export interface UpsertCategoryInput {
  id: string;
  name: string;
  image: string;
  url: string;
  featured: boolean;
}

export const upsertCategory = async (data: UpsertCategoryInput) => {
  try {
    const user = await currentUser();
    if (!user) throw new Error("Unauthenticated.");
    if (user.privateMetadata.role !== "ADMIN")
      throw new Error(
        "Unauthorized Access: Admin Privileges Required for Entry."
      );

    // Vérification existence name / url
    const existing = await db.category.findFirst({
      where: {
        AND: [
          {
            OR: [{ name: data.name }, { url: data.url }],
          },
          {
            NOT: { id: data.id },
          },
        ],
      },
    });

    if (existing) {
      if (existing.name === data.name)
        throw new Error("A category with the same name already exists");
      if (existing.url === data.url)
        throw new Error("A category with the same URL already exists");
    }

    // ✔️ UP SERT propre
    const category = await db.category.upsert({
      where: { id: data.id },
      update: {
        name: data.name,
        url: data.url,
        image: data.image,
        featured: data.featured,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      create: {
        id: data.id,
        name: data.name,
        url: data.url,
        image: data.image,
        featured: data.featured,
        
      },
    });

    return category;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// Function: getAllCategories
// Description: Retrieves all categories from the database.
// Permission Level: Public
// Returns: Array of categories sorted by updatedAt date in descending order.
     export const getAllCategories = async () => {
         // Retrieve all categories from the database
             const categories = await db.category.findMany({
    
                 orderBy: {
                   updatedAt: "desc",
                                },
                             });
                return categories;
                     };

// Function: getCategory
// Description: Retrieves a specific category from the database.
// Access Level: Public
// Parameters:
//   - categoryId: The ID of the category to be retrieved.
// Returns: Details of the requested category.
export const getCategory = async (categoryId: string) => {
  if (!categoryId) throw new Error("Please provide category ID.");

  return db.category.findUnique({
    where: { id: categoryId },
  });
};

// Function: getAllCategoriesForCategory
// Description: Retrieves all SubCategories fro a category from the database.
// Permission Level: Public
// Returns: Array of subCategories of category sorted by updatedAt date in descending order.
export const getAllCategoriesForCategory = async (categoryId: string) => {
  // Retrieve all subcategories of category from the database
  const subCategories = await db.subCategory.findMany({
    where: {
      categoryId,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
  return subCategories;
};



// Function: deleteCategory
// Description: Deletes a category from the database.
// Permission Level: Admin only
// Parameters:
//   - categoryId: The ID of the category to be deleted.
// Returns: Response indicating success or failure of the deletion operation.
export const deleteCategory = async (categoryId: string) => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthenticated.");

  if (user.privateMetadata.role !== "ADMIN")
    throw new Error("Unauthorized Access: Admin Privileges Required.");

  if (!categoryId) throw new Error("Please provide category ID.");

  return db.category.delete({
    where: { id: categoryId },
  });
};
