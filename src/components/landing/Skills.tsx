import { skillsData } from '@/lib/data';
import { Section } from '../common/Section';

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Production experience at work, extended through personal projects.">
      <table className="reveal w-full text-left text-base">
        <thead className="hidden text-base text-muted-foreground md:table-header-group">
          <tr className="border-b">
            <th className="w-1/4 pb-4 font-normal">Area</th>
            <th className="pb-4 font-normal">Production</th>
            <th className="pb-4 font-normal">Projects</th>
          </tr>
        </thead>
        <tbody>
          {skillsData.map((row) => (
            <tr key={row.category} className="block border-b py-5 align-top transition-colors duration-300 hover:border-primary md:table-row">
              <th scope="row" className="block pr-6 text-lg font-bold [font-stretch:112%] md:table-cell md:py-6">{row.category}</th>
              <td className="block pr-6 md:table-cell md:py-6">
                {row.atWork.length > 0 && <span className="text-muted-foreground md:hidden">Production: </span>}
                {row.atWork.join(', ')}
              </td>
              <td className="block text-muted-foreground md:table-cell md:py-6">
                <span className="md:hidden">Projects: </span>
                {row.inProjects.join(', ')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
