import { profile } from "../data/profile";
import { Icon } from "./Icon";

export function ContactLinks() {
  return (
    <p className="contact-links">
      <a className="with-icon" href={profile.github}>
        <Icon name="github" />
        GitHub
      </a>
      {profile.linkedin && (
        <a className="with-icon" href={profile.linkedin}>
          <Icon name="linkedin" />
          LinkedIn
        </a>
      )}
      {profile.email && (
        <a className="with-icon" href={`mailto:${profile.email}`}>
          <Icon name="contact" />
          Email
        </a>
      )}
    </p>
  );
}
