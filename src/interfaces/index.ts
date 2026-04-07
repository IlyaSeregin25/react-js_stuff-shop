export interface IProduct {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: {
    id: number;
    name: string;
    slug: string;
    image: string;
    creationAt: string;
    updatedAt: string;
  };
  images: string[];
  creationAt: string;
  updatedAt: string;
}

export type TProducts = IProduct[];

export interface ICategory {
  creationAt: string;
  id: number;
  image: string;
  name: string;
  slug: string;
  updatedAt: string;
}
export type TCategories = ICategory[];

export interface IItemsByFiltred {
  categoryId?: string;
  price_min?: string;
  price_max?: string;
  title?: string;
}

export type TUserProductsList = { amount: string; size: number; id: number; product: TProducts | [] }[];
