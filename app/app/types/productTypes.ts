export interface ProductCardProps {
  id: number;
  title: string;
  category: string;
  price: number;
  image: string;
  rate: number;
}

export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
