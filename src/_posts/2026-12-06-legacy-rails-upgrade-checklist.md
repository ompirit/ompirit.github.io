---
layout: post
title: How to Plan a Legacy Rails Upgrade
seo_title: Legacy Ruby on Rails Upgrade Checklist for SaaS Teams
description: A practical checklist for upgrading a legacy Rails app while protecting important workflows, planning releases, and testing rollback.
intro: Use this checklist to turn an overdue Ruby or Rails upgrade into a sequence of releases your team can test and operate.
date: 2026-12-06 00:00:00 +0545
permalink: /blog/legacy-rails-upgrade-checklist/
categories:
  - Ruby on Rails
  - Application Modernization
---
A Rails upgrade can expose assumptions in dependencies, background jobs, and production configuration. Give each release a clear purpose and decide how you will verify it before you change the first version constraint.

## Record what is actually running

Start with the Ruby and Rails versions in production, the dependency lockfile, and the versions used by CI, workers, and deployment images. Note dependencies that constrain Ruby or Rails, especially authentication, billing, database adapters, and native extensions. Record which runtime and dependency changes have to land together.

Include the team’s practical constraints. A billing freeze, an external integration test window, or limited overlap with the infrastructure owner can affect which release should go first.

## Protect the flows customers rely on

Pick a small number of end-to-end journeys and cover them before upgrading. For a SaaS product, these might include signing in, changing a subscription, receiving a payment webhook, and processing a queued export. Record the expected database changes and messages as well as what the customer sees.

Add a check that a retry produces the expected result. A release that updates the web process and workers at different times can leave jobs from the previous version in the queue. Include an example of an older job where that applies.

## Split framework updates into testable releases

The Rails upgrade guide recommends progressing through minor versions and addressing deprecation warnings along the way. Review the upgrade notes for each step and check configuration changes before activating new framework defaults. [Upgrading Ruby on Rails](https://guides.rubyonrails.org/upgrading_ruby_on_rails.html)

For each release, document which versions change, which workflows must pass, and which production signals will be watched. Start with concrete stop conditions such as failed subscription changes, growing queue lag, or errors on an endpoint your customers depend on.

## Treat rollback as a test

Check that the previous application version can still read data written by the new version. For a destructive schema change or a new job format, split the work so old and new releases can coexist, or identify the point at which a forward fix becomes the recovery plan. Rehearse the deployment and recovery steps in a representative staging environment.

A useful handoff includes the current version inventory, upgrade sequence, release criteria, and known rollback limits. OmPirit can prepare that plan through a [Rails application audit](/pricing/#rails-audit) and help execute it through [legacy Rails modernization](/services/legacy-modernization/).
