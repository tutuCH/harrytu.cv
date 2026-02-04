import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";
import { Footer } from "@/components/sections/Footer";
import {
  getProfile,
  getExperience,
  getTechStack,
  getCertifications,
  getProjects,
} from "@/app/lib/api-client";

// Enable ISR with 1-hour revalidation
export const revalidate = 3600;

// Force dynamic rendering (required for API routes during build)
export const dynamic = 'force-dynamic';

export default async function Home() {
  // Fetch all data in parallel
  const [profile, experiences, techStack, certifications, projects] =
    await Promise.all([
      getProfile(),
      getExperience(),
      getTechStack(),
      getCertifications(),
      getProjects(),
    ]);

  // Get featured project
  const featuredProject = projects.find((p) => p.featured);

  return (
    <main className="flex min-h-screen w-full flex-col bg-[var(--bg-page)]">
      <Header />
      <Hero profile={profile} />
      <About profile={profile} />
      <TechStack stacks={techStack} />
      <FeaturedProject project={featuredProject} />
      <Experience experiences={experiences} />
      <Certifications certifications={certifications} />
      <Footer profile={profile} />
    </main>
  );
}
