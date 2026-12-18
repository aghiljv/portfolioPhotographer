<script setup lang="ts">
useSeoMeta({
  title: 'Privacy Policy | Tech Blogger',
  ogTitle: 'Privacy Policy | Tech Blogger',
  description: 'Privacy Policy for the Tech Blogger Android app (com.aghiljose.techblogger).',
  ogDescription: 'Privacy Policy for the Tech Blogger Android app (com.aghiljose.techblogger).'
})
</script>

<template>
  <UPage>
    <UPageHero
      title="Privacy Policy"
      description="Last updated: 18 December 2026"
      :ui="{
        title: 'mx-0! text-left',
        description: 'mx-0! text-left'
      }"
    />
    <UPageSection
      :ui="{
        container: 'pt-0!'
      }"
    >
      <div class="max-w-3xl space-y-8 text-sm/relaxed text-muted">
        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Overview
          </h2>
          <p>
            This Privacy Policy explains how information is handled by the
            <strong class="text-highlighted">Tech Blogger</strong> Android application
            (<code>com.aghiljose.techblogger</code>), operated by Aghil Jose.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Information We Collect
          </h2>
          <p>
            Reading blog posts in the Tech Blogger app requires no account, sign-in, or
            personal data.
          </p>
          <p>
            If you choose to submit a comment on a blog post, we collect only the
            <strong class="text-highlighted">Name</strong>,
            <strong class="text-highlighted">Email address</strong>, and
            <strong class="text-highlighted">Comment content</strong> you voluntarily enter.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            How We Use Information
          </h2>
          <p>
            Comment information is used solely to display and moderate comments on blog
            posts and to help prevent spam. We do not sell, rent, or share personal
            information with third-party advertisers or data brokers.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Data Security
          </h2>
          <p>
            All data transmitted between the Tech Blogger app and backend services
            (<code>https://aghiljose.vercel.app</code>) is encrypted in transit using
            HTTPS/TLS. While we take reasonable measures to protect submitted information,
            no method of electronic transmission or storage is completely secure.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Advertising &amp; Third-Party Links
          </h2>
          <p>
            The Tech Blogger app contains no third-party advertisements or ad SDKs.
            The app may include links to external websites (such as
            <a
              href="https://aghiljose.com"
              class="text-primary underline"
            >aghiljose.com</a>,
            GitHub, LinkedIn, and Medium) that are governed by their own privacy policies.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Data Retention &amp; Deletion
          </h2>
          <p>
            Submitted comments remain visible while the associated blog post is published.
            To request deletion of your comment or email address, contact
            <a
              href="mailto:business@aghiljose.com"
              class="text-primary underline"
            >business@aghiljose.com</a>.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Children's Privacy
          </h2>
          <p>
            The Tech Blogger app is not directed at children under 13, and we do not
            knowingly collect personal information from children under 13.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Changes to This Policy &amp; Contact
          </h2>
          <p>
            Any updates to this Privacy Policy will be posted on this page with a revised
            date. If you have questions about this policy, please email
            <a
              href="mailto:business@aghiljose.com"
              class="text-primary underline"
            >business@aghiljose.com</a>.
          </p>
        </section>
      </div>
    </UPageSection>
  </UPage>
</template>
