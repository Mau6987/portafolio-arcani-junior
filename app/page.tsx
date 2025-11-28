import { Header } from "@/components/header"
import { ProfileSidebar } from "@/components/profile-sidebar"
import { ResumeSection } from "@/components/resume-section"
import { SkillsSidebar } from "@/components/skills-sidebar"
import { ProjectsSection } from "@/components/projects-section"
import { CallToAction } from "@/components/call-to-action"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Profile */}
          <aside className="lg:col-span-3">
            <ProfileSidebar />
          </aside>

          {/* Main Content - Resume */}
          <section className="lg:col-span-5">
            <ResumeSection />
          </section>

          {/* Right Sidebar - Skills */}
          <aside className="lg:col-span-4">
            <SkillsSidebar />
          </aside>
        </div>

        <ProjectsSection />

        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
