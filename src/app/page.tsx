"use client";
/**
 * ButtonShowcase.tsx — M3 Button demo page
 * Drop this into any Next.js page or component to preview all variants.
 */

import { useState } from "react";
import { Button, Card, Input } from "../components/ui/atoms";
import { ImageCard, MediaCard } from "../components/ui/molecules";
// ── Icons ────────────────────────────────────────────────────────────────────

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
  );
}

// ─── Avatar leading icon (as in the image) ───────────────────────────────────

function AvatarIcon({
  letter = "E",
  color = "#6355F4",
}: {
  letter?: string;
  color?: string;
}) {
  return (
    <span
      className="flex items-center justify-center rounded-full text-white text-[13px] font-semibold w-full h-full"
      style={{ background: color }}
    >
      {letter}
    </span>
  );
}

// Example icons (use your icon library — lucide-react, heroicons, etc.)
function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  );
}

export default function NamePage() {
  const [showPassword, setShowPassword] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [bio, setBio] = useState("");
  return (
    <div
      className="min-h-screen p-10 font-sans"
      style={
        {
          background: "var(--md-surface)",
        } as React.CSSProperties
      }
    >
      <h1 className="text-2xl font-bold text-[--md-on-surface] mb-1">
        M3 Button System
      </h1>
      <p className="text-sm text-[--md-on-surface-variant] mb-10">
        Material Design 3 · All 5 variants · Tailwind + Next.js
      </p>

      {/* ── All Variants ── */}
      <Section title="Variants — Default size (md)">
        <Button variant="filled">Filled</Button>
        <Button variant="tonal">Tonal</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="elevated">Elevated</Button>
        <Button variant="text">Text</Button>
      </Section>

      {/* ── With Icons ── */}
      <Section title="With Leading Icon">
        <Button variant="filled" leadingIcon={<PlusIcon />}>
          New project
        </Button>
        <Button variant="tonal" leadingIcon={<PlusIcon />}>
          Add item
        </Button>
        <Button variant="outlined" leadingIcon={<PlusIcon />}>
          Create
        </Button>
        <Button variant="elevated" leadingIcon={<PlusIcon />}>
          Compose
        </Button>
        <Button variant="text" leadingIcon={<PlusIcon />}>
          More
        </Button>
      </Section>

      <Section title="With Trailing Icon">
        <Button variant="filled" trailingIcon={<ArrowRightIcon />}>
          Continue
        </Button>
        <Button variant="tonal" trailingIcon={<SendIcon />}>
          Send
        </Button>
        <Button variant="outlined" trailingIcon={<ArrowRightIcon />}>
          Next
        </Button>
      </Section>

      {/* ── Sizes ── */}
      <Section title="Sizes">
        <div className="flex items-center gap-4 flex-wrap">
          <Button variant="filled" size="sm">
            Small
          </Button>
          <Button variant="filled" size="md">
            Medium
          </Button>
          <Button variant="filled" size="lg">
            Large
          </Button>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <Button variant="tonal" size="sm" leadingIcon={<PlusIcon />}>
            Small
          </Button>
          <Button variant="tonal" size="md" leadingIcon={<PlusIcon />}>
            Medium
          </Button>
          <Button variant="tonal" size="lg" leadingIcon={<PlusIcon />}>
            Large
          </Button>
        </div>
      </Section>

      {/* ── Loading ── */}
      <Section title="Loading State">
        <Button variant="filled" loading>
          Saving...
        </Button>
        <Button variant="tonal" loading>
          Processing
        </Button>
        <Button variant="outlined" loading>
          Uploading
        </Button>
      </Section>

      {/* ── Disabled ── */}
      <Section title="Disabled State">
        <Button variant="filled" disabled>
          Filled
        </Button>
        <Button variant="tonal" disabled>
          Tonal
        </Button>
        <Button variant="outlined" disabled>
          Outlined
        </Button>
        <Button variant="elevated" disabled>
          Elevated
        </Button>
        <Button variant="text" disabled>
          Text
        </Button>
      </Section>

      <Section title="Outlined — Style from image">
        <div className="flex flex-col gap-4 w-full max-w-sm">
          {/* Email with avatar icon — exactly as the image */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "white",
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            }}
          >
            <Input
              label="Email"
              type="email"
              required
              defaultValue="example@mail.com"
              leadingIcon={<AvatarIcon letter="E" />}
              className="[&>div>div]:rounded-none [&>div>div]:border-none [&>div>div]:shadow-none"
            />
          </div>

          {/* Password with toggle */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "white",
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            }}
          >
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              required
              defaultValue="••••••••"
              leadingIcon={<LockIcon />}
              trailingIcon={showPassword ? <EyeIcon /> : <EyeOffIcon />}
              onTrailingIconClick={() => setShowPassword((v) => !v)}
              className="[&>div>div]:rounded-none [&>div>div]:border-none [&>div>div]:shadow-none"
            />
          </div>
        </div>
      </Section>

      {/* ── Outlined standard ── */}
      <Section title="Outlined — Standard">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
          <Input label="Full name" leadingIcon={<PersonIcon />} />
          <Input
            label="Email address"
            type="email"
            leadingIcon={<EmailIcon />}
          />
          <Input
            label="Search"
            leadingIcon={<SearchIcon />}
            trailingIcon={searchValue ? <CloseIcon /> : undefined}
            onTrailingIconClick={() => setSearchValue("")}
            value={searchValue}
            onChange={(e) =>
              setSearchValue((e.target as HTMLInputElement).value)
            }
          />
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            leadingIcon={<LockIcon />}
            trailingIcon={showPassword ? <EyeIcon /> : <EyeOffIcon />}
            onTrailingIconClick={() => setShowPassword((v) => !v)}
          />
        </div>
      </Section>

      {/* ── Filled ── */}
      <Section title="Filled — Standard">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
          <Input label="Full name" leadingIcon={<PersonIcon />} />
          <Input
            label="Email address"
            type="email"
            leadingIcon={<EmailIcon />}
          />
          <Input label="Search" leadingIcon={<SearchIcon />} />
          <Input
            label="Password"
            type="password"
            leadingIcon={<LockIcon />}
            trailingIcon={<EyeOffIcon />}
          />
        </div>
      </Section>

      {/* ── Helper text & Error ── */}
      <Section title="Support Text & Validation">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
          <Input
            label="Username"
            helperText="Must be 3–20 characters"
            leadingIcon={<PersonIcon />}
          />
          <Input
            label="Email"
            type="email"
            errorText="Invalid email address"
            error
            defaultValue="not-an-email"
            leadingIcon={<EmailIcon />}
          />
          <Input
            label="Bio"
            helperText="Tell us about yourself"
            characterCount
            maxLength={120}
            multiline
            rows={3}
            value={bio}
            onChange={(e) => setBio((e.target as HTMLTextAreaElement).value)}
          />
          <Input
            label="Password"
            type="password"
            errorText="Password is too short (min 8 chars)"
            error
            leadingIcon={<LockIcon />}
          />
        </div>
      </Section>

      {/* ── Disabled ── */}
      <Section title="Disabled State">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
          <Input
            label="Full name"
            defaultValue="Jane Doe"
            disabled
            leadingIcon={<PersonIcon />}
          />
          <Input
            label="Email"
            defaultValue="jane@mail.com"
            disabled
            leadingIcon={<EmailIcon />}
          />
        </div>
      </Section>

      {/* ── Generic Card ── */}
      <Section title="Card — Generic (children)">
        <div className="flex flex-wrap gap-4 items-start">
          <Card className="p-5 w-48">
            <p className="text-[--md-on-surface] font-semibold">M</p>
          </Card>
          <Card variant="filled" className="p-5 w-48">
            <p className="text-[--md-on-surface] font-semibold">Filled</p>
          </Card>
          <Card variant="outlined" className="p-5 w-48">
            <p className="text-[--md-on-surface] font-semibold">Outlined</p>
          </Card>
          <Card interactive variant="elevated" className="p-5 w-48">
            <p className="text-[--md-on-surface] font-semibold">Interactive</p>
            <p className="text-xs text-[--md-on-surface-variant] mt-1">
              hover / press me
            </p>
          </Card>
        </div>
      </Section>

      {/* ── Media Card ── */}
      <Section title="MediaCard — standard variant">
        <div className="flex flex-wrap gap-6 items-start">
          <MediaCard
            image="https://images.unsplash.com/photo-1541278107931-e006523892df?w=600&q=80"
            imageAlt="Playing cards"
            title="Lorem Ipsum"
            description="Product Designer who focuses on simplicity & usability."
            actions={
              <Button variant="filled" className="w-full">
                Sign in
              </Button>
            }
            variant="standard"
            className="w-65"
          />{" "}
          <MediaCard
            image="https://images.unsplash.com/photo-1541278107931-e006523892df?w=600&q=80"
            imageAlt="Playing cards"
            title="Lorem Ipsum"
            description="Product Designer who focuses on simplicity & usability."
            actions={
              <Button variant="filled" className="w-full">
                Sign in
              </Button>
            }
            variant="standard"
            className="w-65"
          />
        </div>
      </Section>

      <Section title="MediaCard — overlay variant">
        <div className="flex flex-wrap gap-6 items-start">
          <MediaCard
            image="https://images.unsplash.com/photo-1589802829985-817e51171b92?w=600&q=80"
            imageAlt="Buenos Aires"
            title="Lorem Ipsum"
            description="Product Designer who focuses on simplicity & usability."
            actions={
              <Button variant="filled" className="w-full">
                Sign in
              </Button>
            }
            variant="overlay"
            className="w-65"
          />

          <ImageCard
            image="https://images.unsplash.com/photo-1589802829985-817e51171b92?w=600&q=80"
            className="aspect-4/3 w-90 h-auto"
          >
             <p>
              xd
             </p>
          </ImageCard>
        </div>
      </Section>
    </div>
  );
}

// Helper layout component
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-10">
      <p className="text-xs font-semibold tracking-widest uppercase text-[--md-on-surface-variant] mb-4 opacity-60">
        {title}
      </p>
      <div className="flex flex-wrap gap-3 items-center">{children}</div>
    </div>
  );
}
