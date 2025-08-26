import React from "react";
import type { SocialLinkProps } from "@/constants/commonTypes";

const SocialLink: React.FC<SocialLinkProps> = ({ href, icon: Icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-white/60 hover:text-green-400 transition-colors duration-300"
  >
    <Icon />
  </a>
);

export default SocialLink;
