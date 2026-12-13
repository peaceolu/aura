// EDIT EVERYTHING HERE: contact, images, hairstyles, schedule, testimonials.
export const site={name:"Aura",tag:"Hair Studio",phone:"+234 800 000 0000",whatsapp:"2348000000000",instagram:"https://instagram.com/yourhandle",email:"hello@aurahair.com",location:"Lekki Phase 1, Lagos",hours:"Mon–Sat · 9am–5pm"};
// Put your photos in /public/images/ with these names. Missing files show a neutral placeholder.
export const images={hero:"/images/hero.jpg",stylist:"/images/stylist.jpg",about:"/images/about.jpg",t1:"/images/testimonial-01.jpg"};
export const categories=["Braids","Cornrows","Wig Styling","Ponytails","Natural Hair","Special Occasion"];
export const hairstyles=[
{id:"knotless",name:"Knotless Braids",cat:"Braids",desc:"Feather-light braids with a flawless, tension-free root.",hours:5,price:60000,img:"/images/knotless.jpg"},
{id:"boho",name:"Boho Braids",cat:"Braids",desc:"Free-flowing curls woven through soft knotless braids.",hours:6,price:75000,img:"/images/boho.jpg"},
{id:"cornrows",name:"Sculpted Cornrows",cat:"Cornrows",desc:"Precise, graphic lines designed around your face.",hours:3,price:30000,img:"/images/cornrows.jpg"},
{id:"wig",name:"Wig Installation",cat:"Wig Styling",desc:"Seamless melt, custom cut and a natural finish.",hours:2,price:35000,img:"/images/wig.jpg"},
{id:"ponytail",name:"Sleek Ponytail",cat:"Ponytails",desc:"Glass-smooth, high-polish ponytail with length.",hours:2,price:25000,img:"/images/ponytail.jpg"},
{id:"natural",name:"Natural Hair Styling",cat:"Natural Hair",desc:"Treatment-led styling that celebrates your texture.",hours:3,price:28000,img:"/images/natural.jpg"},
{id:"fulani",name:"Fulani Braids",cat:"Braids",desc:"Heritage pattern with delicate beads and accents.",hours:5,price:55000,img:"/images/fulani.jpg"},
{id:"bridal",name:"Bridal & Occasion Styling",cat:"Special Occasion",desc:"Bespoke styling for your most photographed day.",hours:3,price:50000,img:"/images/bridal.jpg"}];
// day index 0=Sunday. null = unavailable. Hours are 24h numbers. step = slot spacing in hours.
export const defaultSchedule={step:1,days:{0:null,1:{o:9,c:17},2:{o:9,c:17},3:null,4:{o:9,c:17},5:{o:9,c:18},6:{o:10,c:16}}};
export const testimonials=[{n:"Adaeze",q:"Sample review: the most relaxing, precise appointment I've ever had."},{n:"Folake",q:"Sample review: my braids lasted weeks and still looked brand new."},{n:"Tife",q:"Sample review: she listens first, then creates something beautiful."}];
