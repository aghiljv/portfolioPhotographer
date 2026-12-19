<script setup lang="ts">
useSeoMeta({
  title: 'Privacy Policy | Aghil Jose Studio',
  ogTitle: 'Privacy Policy | Aghil Jose Studio',
  description: 'Privacy Policy for the Aghil Jose Studio Android app (com.aghiljose.studio).',
  ogDescription: 'Privacy Policy for the Aghil Jose Studio Android app (com.aghiljose.studio).'
})
</script>

<template>
  <UPage>
    <UPageHero
      title="Privacy Policy"
      description="Last updated: 19 December 2026"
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
            <strong class="text-highlighted">Aghil Jose Studio</strong> Android application
            (<code>com.aghiljose.studio</code>), operated by Aghil Jose.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Information We Collect
          </h2>
          <p>
            The Aghil Jose Studio app requires no account or sign-in and does not collect,
            store, or share any personal user data. Saved journal articles and reader
            preferences are stored locally on your device only.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Network Requests &amp; External Booking
          </h2>
          <p>
            Portfolio showcases, service details, and journal articles are fetched over
            encrypted HTTPS/TLS from
            <a
              href="https://photography.aghiljose.com"
              class="text-primary underline"
            >photography.aghiljose.com</a>.
            When you tap to book a shoot or send an email, the app opens external services
            (Cal.com or your email client), which are governed by their own privacy policies.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Advertising &amp; Third-Party Links
          </h2>
          <p>
            The app contains no third-party advertisements or ad SDKs. External social links
            (such as Instagram, YouTube, and LinkedIn) are governed by their own privacy
            policies.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Children's Privacy
          </h2>
          <p>
            The Aghil Jose Studio app is not directed at children under 13 and does not
            knowingly collect personal information from anyone, including children under 13.
          </p>
        </section>

        <section class="space-y-2">
          <h2 class="text-lg font-semibold text-highlighted">
            Contact
          </h2>
          <p>
            Any updates to this Privacy Policy will be posted on this page with a revised
            date. For questions, contact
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
