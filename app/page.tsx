import { PortfolioClient } from "@/components/site/portfolio-client";
import { fetchGitHubCredibility } from "@/lib/github";
import { getPortfolioData } from "@/lib/portfolio";

export const revalidate = 60 * 30;

export default async function HomePage() {
  const [data, githubStats] = await Promise.all([
    getPortfolioData(),
    fetchGitHubCredibility("Obiajulu-gif"),
  ]);

  const socials = data.content.socials;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Okoye Emmanuel Obiajulu",
    alternateName: ["Okoye Emmanuel", "Emmanuel Okoye"],
    url: "https://okoye-emma-obi.vercel.app",
    image: "https://okoye-emma-obi.vercel.app/images/emmanuel.png",
    jobTitle: "Full-Stack, AI & Blockchain Software Engineer",
    worksFor: data.content.experience.slice(0, 2).map((item) => ({ "@type": "Organization", name: item.company })),
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Nigeria, Nsukka" },
    address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
    knowsAbout: data.content.resumeHighlights.coreSkills,
    award: data.awards.map((award) => `${award.placement ? `${award.placement}, ` : ""}${award.title} (${award.year})`),
    sameAs: [socials.github, socials.linkedin, socials.x, "https://huggingface.co/Emmanuel-okoye"].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PortfolioClient data={data} githubStats={githubStats} />
    </>
  );
}
