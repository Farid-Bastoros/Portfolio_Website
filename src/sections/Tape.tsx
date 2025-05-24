import StarIcon from "@/assets/icons/star.svg";

const words = [
  "Performant",
  "Accessible",
  "Secure",
  "Interactive",
  "Scalable",
  "User Friendly",
  "Maintainable",
  "Search Optimized",
  "Usuable",
  "Reliable",
];

export const TapeSection = () => {
  return (
    <div className="bg-black mb-10 bg-gradient-to-r  from-emerald-300 to-sky-400">
      <div className="flex gap-4">
        {words.map((word) => (
          <div key={word} className="inline-flex gap-4">
            <span>{word}</span>
            <StarIcon className="size-6" />
          </div>
        ))}
      </div>
    </div>
  );
};
