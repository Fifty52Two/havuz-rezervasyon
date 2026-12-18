import type { RuleGroup } from "@/lib/rules";

export default function RulesText({ groups }: { groups: RuleGroup[] }) {
  return (
    <div className="space-y-5">
      {groups.map((g) => (
        <div key={g.title}>
          <h3 className="mb-1.5 text-[1.0625rem] font-bold">{g.title}</h3>
          <ul className="list-disc space-y-1 pl-5">
            {g.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
