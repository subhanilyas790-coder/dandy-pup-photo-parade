import {
  Bath,
  Brush,
  Camera,
  Heart,
  Scissors,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  category: "grooming" | "sitting";
};

export const homeServices: Service[] = [
  { title: "Bath & blow dry", description: "A fresh clean and a comfortable finish.", icon: Bath, category: "grooming" },
  { title: "Breed styling", description: "A tidy trim shaped around your dog's coat.", icon: Scissors, category: "grooming" },
  { title: "Puppy's first groom", description: "A gentle introduction at your pup's pace.", icon: Heart, category: "grooming" },
  { title: "Nervous dog care", description: "Patient, gentle handling for dogs who need time.", icon: Heart, category: "grooming" },
  { title: "Nails & ears", description: "A neat-up for the little details.", icon: Sparkles, category: "grooming" },
  { title: "Dog sitting & stays", description: "Care while you're away, with photo and video updates.", icon: Camera, category: "sitting" },
];

export const groomingServices: Service[] = [
  { title: "Bath & blow dry", description: "A wash and blow dry, with coat care suited to your dog.", icon: Bath, category: "grooming" },
  { title: "Full haircut & breed styling", description: "A tailored trim to help your dog feel fresh and look dandy.", icon: Scissors, category: "grooming" },
  { title: "Puppy's first groom", description: "A calm, gentle introduction to the grooming experience.", icon: Heart, category: "grooming" },
  { title: "Nervous & rescue dog grooming", description: "Patient handling, with time to help your dog settle in.", icon: Heart, category: "grooming" },
  { title: "De-shedding treatment", description: "Coat care to help lift loose hair during a groom.", icon: Brush, category: "grooming" },
  { title: "Nail trimming", description: "A tidy nail trim as part of your dog's care.", icon: Sparkles, category: "grooming" },
  { title: "Ear cleaning", description: "A gentle clean to finish off the grooming visit.", icon: Sparkles, category: "grooming" },
  { title: "Face, feet & sanitary trim", description: "A careful tidy of the areas that need a little extra attention.", icon: Scissors, category: "grooming" },
  { title: "Bow tie / bandana finish", description: "A dapper finishing touch for the trip home.", icon: Sparkles, category: "grooming" },
  { title: "Dog sitting & stays", description: "Dog sitting with photo and video updates. Call to ask about availability.", icon: Camera, category: "sitting" },
];