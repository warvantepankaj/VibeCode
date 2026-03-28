export interface Car {
  id: string;
  name: string;
  subName: string;
  year: string;
  horsepower: string;
  topSpeed: string;
  acceleration: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  introSection: {
      title: string;
      subtitle: string;
  };
  driftSection: {
      title: string;
      subtitle: string;
  };
  performanceSection: {
      title: string;
      subtitle: string;
  };
  finalSection: {
      title: string;
      subtitle: string;
  };
}

export const cars: Car[] = [
{
 id: "f8",
 name: "Ferrari F8 Tributo",
 subName: "Engineered for adrenaline.",
 year: "2024",
 horsepower: "710 HP",
 topSpeed: "340 km/h",
 acceleration: "2.9s",
 folderPath: "/images/ferrari",
 themeColor: "#ff0000",
 gradient: "linear-gradient(135deg, #7f0000 0%, #ff0000 100%)",
 introSection: {
   title: "Ferrari F8 Tributo.",
   subtitle: "Power in motion."
 },
 driftSection: {
   title: "Controlled aggression.",
   subtitle: "Every frame captures pure mechanical emotion."
 },
 performanceSection: {
   title: "710 horses unleashed.",
   subtitle: "Twin turbo V8 engineered for explosive response."
 },
 finalSection: {
   title: "Born for corners.",
   subtitle: "Aerodynamics perfected for extreme lateral precision."
 }
}
]
