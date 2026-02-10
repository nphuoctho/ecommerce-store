import StoreLogo from "@/components/icons/store-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

const footerSections = [
  {
    title: "Product",
    links: [
      {
        title: "Overview",
        href: "#",
      },
      {
        title: "Features",
        href: "#",
      },
      {
        title: "Solutions",
        href: "#",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        title: "Blog",
        href: "#",
      },
      {
        title: "Newsletter",
        href: "#",
      },
      {
        title: "Events",
        href: "#",
      },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-t bg-primary-foreground px-4 sm:px-6">
      <div className="grid grid-cols-2 gap-x-8 gap-y-10 px-6 py-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 xl:px-0">
        <div className="col-span-full xl:col-span-2">
          {/* Logo */}
          <StoreLogo />

          <p className="mt-4 text-muted-foreground">
            Design amazing digital experiences that create more happy in the
            world.
          </p>
        </div>

        {footerSections.map(({ title, links }) => (
          <div key={title}>
            <h6 className="font-medium">{title}</h6>
            <ul className="mt-6 space-y-4">
              {links.map(({ title, href }) => (
                <li key={title}>
                  <Link
                    className="text-muted-foreground hover:text-foreground"
                    href={href}
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Subscribe Newsletter */}
        <div className="col-span-2">
          <h6 className="font-medium">Stay up to date</h6>
          <form className="mt-6 flex items-center gap-2">
            <Input
              className="max-w-64 grow"
              placeholder="Enter your email"
              type="email"
            />
            <Button>Subscribe</Button>
          </form>
        </div>
      </div>
      <Separator />
      <div className="mx-auto px-6 py-8 xl:px-0">
        {/* Copyright */}
        <p className="text-muted-foreground text-base font-medium text-center">
          &copy; {new Date().getFullYear()}{" "}
          <Link href="/" target="_blank">
            Fake Store Demo
          </Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
