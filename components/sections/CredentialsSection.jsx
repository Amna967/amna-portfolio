"use client";

import Reveal from "@/components/ui/Reveal";
import CredentialCard from "@/components/ui/CredentialCard";

const credentialGroups = [
  {
    title: "University Recommendations",
    items: [
      {
        title: "AI Reference Letter",
        category: "University Recommendation",
        type: "pdf",
        src: "/images/ai-reference-letter.pdf",
        privacyNote: "Original document available upon request.",
      },
      {
        title: "Software Engineering Reference Letter",
        category: "University Recommendation",
        type: "pdf",
        src: "/images/software-engineering-reference-letter.pdf",
        privacyNote: "Original document available upon request.",
      },
    ],
  },
  {
    title: "Certifications",
    items: [
      {
        title: "English Language Proficiency Certificate",
        category: "Certification",
        type: "image",
        src: "/images/english-proficiency-certificate.jpeg",
        alt: "English Language Proficiency Certificate",
        privacyNote: "Certificate details available upon request.",
      },
      {
        title: "Responsive Web Design Developer Certification",
        category: "Certification",
        type: "pdf",
        src: "/images/freecodecamp-certificate.pdf",
        privacyNote: "Certificate details available upon request.",
      },
    ],
  },
];

export default function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="section-y"
    >
      <div className="container-page">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Credentials
            </p>
            <h2
              id="credentials-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              Certificates &amp; Recommendations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Academic recommendations and certifications supporting my technical and professional background.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 space-y-10">
          {credentialGroups.map((group) => (
            <div key={group.title}>
              <Reveal>
                <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                  {group.title}
                </h3>
              </Reveal>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-2">
                {group.items.map((credential, index) => (
                  <CredentialCard
                    key={credential.title}
                    credential={credential}
                    delay={index * 0.15}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
