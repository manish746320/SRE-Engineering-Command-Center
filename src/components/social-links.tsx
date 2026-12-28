import { socialProfiles } from "@/lib/site-data";

type SocialLinksProps = {
  variant?: "compact" | "cards";
};

export function SocialLinks({ variant = "cards" }: SocialLinksProps) {
  if (variant === "compact") {
    return (
      <div className="social-row" aria-label="Social media and developer profiles">
        {socialProfiles.map((profile) =>
          profile.href ? (
            <a
              key={profile.id}
              className="social-button"
              data-platform={profile.id}
              href={profile.href}
              target="_blank"
              rel="noreferrer"
              aria-label={profile.label}
              title={profile.label}
            >
              {profile.short}
            </a>
          ) : (
            <span
              key={profile.id}
              className="social-button is-placeholder"
              data-platform={profile.id}
              role="img"
              aria-label={`${profile.label} profile URL not added yet`}
              title={`${profile.label}: profile link to be added`}
            >
              {profile.short}
            </span>
          ),
        )}
      </div>
    );
  }

  return (
    <div className="social-profile-grid" aria-label="Social media and developer profiles">
      {socialProfiles.map((profile) => {
        const content = (
          <>
            <span className="social-profile-mark" data-platform={profile.id} aria-hidden="true">
              {profile.short}
            </span>
            <span className="social-profile-copy">
              <strong>{profile.label}</strong>
              <small>{profile.href ? profile.description : "Profile link to be added"}</small>
            </span>
            <b className="social-profile-action">{profile.href ? "↗" : "Add URL"}</b>
          </>
        );

        return profile.href ? (
          <a
            className="social-profile-card"
            data-platform={profile.id}
            href={profile.href}
            key={profile.id}
            target="_blank"
            rel="noreferrer"
          >
            {content}
          </a>
        ) : (
          <div
            className="social-profile-card is-placeholder"
            data-platform={profile.id}
            key={profile.id}
            role="note"
            aria-label={`${profile.label} profile link to be added later`}
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
