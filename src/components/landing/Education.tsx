import { certificationsData, educationData } from '@/lib/data';
import { Section } from '../common/Section';

export default function Education() {
  return (
    <Section id="education" title="Education and certifications">
      <div className="grid gap-12 md:grid-cols-2">
        <ul className="space-y-6">
          {educationData.map((item) => (
            <li key={item.degree}>
              <h3 className="text-xl font-bold leading-snug [font-stretch:120%]">{item.degree}</h3>
              <p className="mt-1">{item.institution.split('\n').join(', ')}</p>
              <p className="text-muted-foreground">{item.duration}</p>
            </li>
          ))}
        </ul>
        <ul className="space-y-5">
          {certificationsData.map((cert) => (
            <li key={cert.title}>
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-link">
                {cert.title}
              </a>
              <p className="text-muted-foreground">{cert.issuer}</p>
              {cert.subCourses.length > 0 && (
                <details className="mt-1">
                  <summary className="cursor-pointer py-1 text-sm">Show {cert.subCourses.length} courses</summary>
                  <ul className="mt-1 space-y-1.5 pl-4 text-sm">
                    {cert.subCourses.map((course) => (
                      <li key={course.title}>
                        <a href={course.link} target="_blank" rel="noopener noreferrer" className="text-link">
                          {course.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
