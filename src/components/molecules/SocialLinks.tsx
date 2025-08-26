"use client";
import React from "react";
import { SOCIAL_LINKS } from "@/constants/site";
import SocialLink from "@/components/atoms/SocialLink";
import LinkedInIcon from "@/components/atoms/LinkedInIcon";
import GitHubIcon from "@/components/atoms/GitHubIcon";

const SocialLinks: React.FC = () => (
  <div className="mt-8 border-t border-green-500/20 pt-4 flex items-center justify-center space-x-6">
    <SocialLink href={SOCIAL_LINKS.linkedin} icon={LinkedInIcon} />
    <SocialLink href={SOCIAL_LINKS.github} icon={GitHubIcon} />
  </div>
);

export default SocialLinks;
