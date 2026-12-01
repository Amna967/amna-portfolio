import { skillCategories } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import SkillTickerRow from "@/components/ui/SkillTickerRow";

const allSkills = skillCategories.flatMap((category) => category.skills);

function estimateSkillWidth(skill) {
  return skill.length * 8 + 44;
}

function distributeSkills(skills) {
  const rows = [[], []];
  const widths = [0, 0];
  const sorted = [...skills].sort(
    (a, b) => estimateSkillWidth(b) - estimateSkillWidth(a),
  );

  for (const skill of sorted) {
    const index = widths[0] <= widths[1] ? 0 : 1;
    rows[index].push(skill);
    widths[index] += estimateSkillWidth(skill) + 16;
  }

  const byOriginalOrder = new Map(skills.map((skill, index) => [skill, index]));
  for (const row of rows) {
    row.sort((a, b) => byOriginalOrder.get(a) - byOriginalOrder.get(b));
  }

  return rows;
}

const [rowOneSkills, rowTwoSkills] = distributeSkills(allSkills);

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-y overflow-x-clip bg-section"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            label="Technical Skills"
            title="Technologies I work with"
            description="The tools I use across frontend, backend, databases, and automation."
            align="center"
          />
        </Reveal>

        <div className="mt-12 space-y-4 sm:space-y-5" aria-label="Technical skills">
          <Reveal delay={0.12}>
            <SkillTickerRow
              skills={rowOneSkills}
              direction="left"
              duration={38}
            />
          </Reveal>
          <Reveal delay={0.24}>
            <SkillTickerRow
              skills={rowTwoSkills}
              direction="right"
              duration={42}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
