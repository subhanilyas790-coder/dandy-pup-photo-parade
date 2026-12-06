export type CustomerReview = {
  name: string;
  localGuide?: boolean;
  text: string;
  reply?: string;
  tags?: string[];
};

export const reviews: CustomerReview[] = [
  {
    name: "Cazza J",
    localGuide: true,
    text: "Come and see Olivia for your dog grooming. She also has a dog sitting service, and I met her two doggie visitors today. With 15 years of experience in grooming, Olivia will do a beautiful job grooming your furry friends !",
    reply: "Ah you're so sweet Caz, thank you xx And 18 years! 18 years of doing this amazing job. 😊 xx",
  },
  {
    name: "Kym Byrnes",
    localGuide: true,
    text: "There is nothing not to love about the beautiful Olivia. Not only is she the best groomer in the Shire she is a beautiful kind hearted soul. My 17 year old Milly adores Olivia and my rescue doggy Pinkie feels the same way. I was really concerned Pinkie may be difficult to groom due to fear but once again Olivia worked with Pinkie to ease her stress.",
    reply: "Thanks Kym. I love my Milly moo and pinkie is coming around so good now and I'm proud of her hard efforts xx",
  },
  {
    name: "Eriko Simmons",
    text: "My 11 year old moodle - Coco is usually nervous getting his hair styled. But, Olivia is very professional and good with dogs. Coco came back home very happy and smelling & looking great. Also it was quick so, Coco didn't get stressed😊 Thank you Olivia!",
    reply: "Awww thank you so much Eriko, this review means so much to me, coco was a little gem and I can't wait to see you guys again!",
  },
  {
    name: "Mark Beath",
    localGuide: true,
    text: "I cannot rate Olivia and her team highly enough! Jesse and I had been to 5 different groomers in the past and have finally found the perfect one. They do such an amazing job and you can tell that they just love animals and their job. Jesse is always so loved when he is there and it is such a relief to know he is in amazing hands!",
    reply: "Hey Mark and Jesse, Only just saw this amazing review you left, how lovely of you to write such lovely words. Thank you guys so much and so happy you and Jesse found me 🥰",
  },
  {
    name: "Joelene Stuart",
    localGuide: true,
    text: "Olivia has been taking care of my furbaby for over 12 months. The care is exceptional. She is always accomodating. Loves and knows animals well, being a groomer too. A very good one. I had my Deeno groomed during his stay aswell. My Deeno came home feeling like a king, was very calm and happy wen he came home. I think he really enjoyed the time there and funnily , his usual feet licking habit has totally disapeared ! Olivia cares about your pet , i highly recommend Dandy Puppies and your pet will be in safe hands even sends regular updates and videos too during any stays ! Deeno will be back to see you soon. ❤️",
    reply: "I love this review Joelene ! We miss Deeno and can't wait to see him again 😘",
  },
  {
    name: "Jody Turner",
    text: "Olivia is amazing my mini toy poodle was horrified after her first experience to a dog groomer !! I was amazed to see her so calm for Olivia whilst i enjoyed baby cuddles with Dapphine 🥰💕 Found a much better dog groomer and no yelping from Miss Ziggy !! Shes a keeper thanx Olivia @ Dandy Puppies 🥰💕",
    reply: "Ziggy is one of my fav, 💜 you both x",
  },
  {
    name: "Isobel Burton",
    text: "Our 1 year old Toy Cavoodle Nala always looks fantastic after her groom! She loves Olivia to bits and gets so excited to go see her - on our walks she tries to run down her driveway to say hi! Such a friendly but yet professional experience. Could not ask for a better groomer!",
    reply: "Ah you guys are incredible, thank you so much for all your kind words 💕 Nala is the best!",
  },
  {
    name: "Almedina Rovasanin",
    text: "Took my 6 month old Chihuahua here twice for doggy daycare. Of course I missed my little bub the minute I dropped her off but Olivia kept me updated all day with lovely pics and vids of my girl having fun and going on walks. Even groomed her coat and nails for free which was a nice touch.",
    tags: ["Responsiveness", "Reliability", "Quality", "Professionalism", "Value"],
  },
];