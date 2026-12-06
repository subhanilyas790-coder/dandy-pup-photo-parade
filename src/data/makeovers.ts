import cavoodle from "@/assets/makeover-cavoodle.jpg";
import cocker from "@/assets/makeover-cocker.jpg";
import maltese from "@/assets/makeover-maltese.jpg";
import schnauzer from "@/assets/makeover-schnauzer.jpg";
import shihTzu from "@/assets/makeover-shih-tzu.jpg";
import toyPoodle from "@/assets/makeover-toy-poodle.jpg";

export type Makeover = {
  id: string;
  beforeSrc: string;
  afterSrc: string;
  dogName: string;
  breed: string;
  service: string;
  note: string;
};

const exampleNote = "Illustrative grooming example";

export const makeovers: Makeover[] = [
  { id: "cavoodle", beforeSrc: cavoodle, afterSrc: cavoodle, dogName: "Cavoodle example", breed: "Cavoodle", service: "Wash & style", note: exampleNote },
  { id: "cocker", beforeSrc: cocker, afterSrc: cocker, dogName: "Cocker Spaniel example", breed: "Cocker Spaniel", service: "Coat styling", note: exampleNote },
  { id: "maltese", beforeSrc: maltese, afterSrc: maltese, dogName: "Maltese example", breed: "Maltese", service: "Wash & style", note: exampleNote },
  { id: "schnauzer", beforeSrc: schnauzer, afterSrc: schnauzer, dogName: "Schnauzer example", breed: "Schnauzer", service: "Breed styling", note: exampleNote },
  { id: "shih-tzu", beforeSrc: shihTzu, afterSrc: shihTzu, dogName: "Shih Tzu example", breed: "Shih Tzu", service: "Coat styling", note: exampleNote },
  { id: "toy-poodle", beforeSrc: toyPoodle, afterSrc: toyPoodle, dogName: "Toy Poodle example", breed: "Toy Poodle", service: "Wash & style", note: exampleNote },
];