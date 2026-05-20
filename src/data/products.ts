export type ProductKind = "board" | "goggles" | "helmet" | "twinBoards" | "jacket";

export interface Product {
  id: number;
  title: string;
  subtitle?: string;
  tags: string[];
  price: number;
  payText: string;
  badge: string;
  kind: ProductKind;
  tall?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    title: "酷峰KUFUN 滑雪单板",
    subtitle: "扭力加倍滑雪",
    tags: ["颜值性能俱佳", "强韧"],
    price: 2240,
    payText: "16人付款",
    badge: "全新",
    kind: "board",
    tall: true,
  },
  {
    id: 2,
    title: "ANON M4S 男",
    tags: ["防雾", "磁吸"],
    price: 2789,
    payText: "3人想要",
    badge: "95新",
    kind: "goggles",
  },
  {
    id: 3,
    title: "萨洛蒙(Salomon) 25新",
    tags: ["雪镜一体式头盔", "自由式滑雪"],
    price: 4784,
    payText: "2人付款",
    badge: "95新",
    kind: "helmet",
    tall: true,
  },
  {
    id: 4,
    title: "萨洛蒙(Salomon) 25新",
    tags: ["雪镜一体式头盔", "自由式滑雪"],
    price: 4784,
    payText: "2人付款",
    badge: "95新",
    kind: "twinBoards",
  },
  {
    id: 5,
    title: "BURTON AK 滑雪夹克",
    tags: ["防水透气", "轻量保暖"],
    price: 3280,
    payText: "8人付款",
    badge: "95新",
    kind: "jacket",
  },
];
