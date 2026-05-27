export interface ProductColor {
  name: string;
  hex: string;
  backgroundClass: string;
}

export interface ProductSpec {
  label: string;
  value: string;
  iconName: string;
}

export interface Product {
  id: string;
  name: string;
  englishName: string;
  category: string;
  tagline: string;
  description: string;
  price: string;
  colors: ProductColor[];
  specs: ProductSpec[];
  highlightMetric: {
    value: string;
    label: string;
  };
}

export interface CompanyStat {
  value: string;
  label: string;
  detail: string;
}

export interface TechnologyHighlight {
  title: string;
  description: string;
  iconName: string;
}
