export interface Item {
  id: number;
  name: string;
  sku: string;
  category: string;
  description: string;
  price: number;
  stockQuantity: number;
  minimumStock: number;
  status: string;
  supplier: string;
  storageLocation: string;
  lastUpdated: string; 
  imageUrl: string;
}