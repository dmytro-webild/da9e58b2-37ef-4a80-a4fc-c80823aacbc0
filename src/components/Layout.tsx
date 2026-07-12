import FooterSimpleCard from '@/components/sections/footer/FooterSimpleCard';
import NavbarDropdown from '@/components/ui/NavbarDropdown';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Accueil",
    "href": "#"
  },
  {
    "name": "À propos",
    "href": "#about"
  },
  {
    "name": "Services",
    "href": "#services"
  },
  {
    "name": "Contact",
    "href": "#contact"
  },
  {
    "name": "Galerie",
    "href": "#gallery"
  },
  {
    "name": "Témoignages",
    "href": "#testimonials"
  },
  {
    "name": "FAQ",
    "href": "#faq"
  }
];

  return (
    <StyleProvider buttonVariant="bubble" siteBackground="noise" heroBackground="lightRaysCenter">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarDropdown
      logo="Clean REK ⚡️"
      ctaButton={{
        text: "Soumission",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimpleCard
      brand="Clean REK ⚡️"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Hottes de cuisine",
              href: "#",
            },
            {
              label: "Entretien des bureaux",
              href: "#",
            },
            {
              label: "Ventilation",
              href: "#",
            },
          ],
        },
        {
          title: "Entreprise",
          items: [
            {
              label: "À propos",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Politique de confidentialité",
              href: "#",
            },
          ],
        },
      ]}
      copyright="© 2024 Clean REK Inc. Tous droits réservés."
      links={[
        {
          label: "Confidentialité",
          href: "#",
        },
        {
          label: "Conditions",
          href: "#",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
