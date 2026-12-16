export const projectCategories = ["3D", "Motion", "Branding", "Social", "AI", "Key Visual"] as const;

export type ProjectCategory = (typeof projectCategories)[number];
