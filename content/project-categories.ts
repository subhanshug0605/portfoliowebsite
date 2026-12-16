export const projectCategories = ["3D", "Motion", "Branding", "Social", "AI", "Key Visual", "Pipeline"] as const;

export type ProjectCategory = (typeof projectCategories)[number];
