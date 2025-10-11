import React from 'react';
import { Github, Mail, Globe } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "API",
      links: [
        { href: "https://satchecker.readthedocs.io/en/latest/", text: "SatChecker API User Guide", icon: undefined },
        { href: "https://satchecker.cps.iau.org/api/docs/", text: "SatChecker API Documentation", icon: undefined }
      ]
    },
    {
      title: "Resources", 
      links: [
        { href: "https://score.cps.iau.org/", text: "Satellite Constellation Observation Repository", icon: undefined }
      ]
    },
    {
      title: "Connect",
      links: [
        { href: "https://github.com/iausathub/satchecker", text: "SatChecker on GitHub", icon: Github },
        { href: "mailto:sathub@cps.iau.org", text: "sathub@cps.iau.org", icon: Mail },
        { href: "https://cps.iau.org/", text: "IAU CPS", icon: Globe }
      ]
    }
  ];

  return (
    <footer className="mt-auto bg-secondary-dark text-white text-sm">
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo Column */}
            <div className="flex justify-center items-center">
              <img 
                src="/images/CPS_Logo_Col.png" 
                alt="IAU CPS logo" 
                className="max-w-full h-auto" 
                width="110"
              />
            </div>

            {footerSections.map((section) => (
              <div key={section.title} className="text-center md:text-left">
                <h2 className="text-sm font-bold uppercase mb-4">{section.title}</h2>
                <div className="w-15 h-0.5 bg-blue-500 mx-auto md:mx-0 mb-4"></div>
                <div className="space-y-2">
                  {section.links.map((link) => (
                    <p key={link.href} className="flex items-center">
                      {link.icon && <link.icon className="w-4 h-4 mr-2" />}
                      <a href={link.href} className="text-white hover:text-gray-300">{link.text}</a>
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Copyright */}
      <div className="text-center py-3 bg-black bg-opacity-20">
        © {currentYear}{' '}
        <a className="text-white hover:text-gray-300" href="https://cps.iau.org/">
          IAU Centre for the Protection of the Dark and Quiet Sky
        </a>
      </div>
    </footer>
  );
}