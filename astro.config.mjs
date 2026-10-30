// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import markdoc from '@astrojs/markdoc';

import starlightClixThemePlugin from './src/theme/clix-theme/index.ts';

export default defineConfig({
	site: 'https://docs.testclix.com',
	redirects: {
		'/testclix-platform/permissions': '/project-management/permissions',
	},
	integrations: [
		markdoc(),
		starlight({
			title: 'TestCLIX Docs',
			logo: {
				dark: './src/assets/no_desc_logo_horizontal_dark.svg',
				light: './src/assets/no_desc_logo_horizontal_light.svg',
				alt: 'TestCLIX',
				replacesTitle: true,
			},
			favicon: '/favicon.ico',
			head: [
				{
					tag: 'meta',
					attrs: {
						property: 'og:image',
						content: 'https://docs.testclix.com/social-preview.png',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:type',
						content: 'image/png',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:width',
						content: '1200',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:height',
						content: '588',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:alt',
						content: 'TestCLIX Documentation',
					},
				},
				{
					tag: 'meta',
					attrs: {
						name: 'twitter:image',
						content: 'https://docs.testclix.com/social-preview.png',
					},
				},
				{
					tag: 'meta',
					attrs: {
						name: 'twitter:image:alt',
						content: 'TestCLIX Documentation',
					},
				},
			],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/TestCLIX/testclix.github.io' }],
			plugins: [starlightClixThemePlugin()],
			sidebar: [
				{
					label: 'TestCLIX Platform',
					items: [
						{ label: 'Overview', link: '/testclix-platform/overview' },
						{ label: 'Testing Capabilities', link: '/testclix-platform/testing-capabilities' },
						{ label: 'Schedule Monitoring', link: '/testclix-platform/schedule-monitoring' },
						{ label: 'Codeless Recorder', link: '/testclix-platform/codeless-recorder' },
						{ label: 'Session Player', link: '/testclix-platform/session-player' },
					]
				},
				{
					label: 'Quick Start',
					badge: { text: 'Guide', variant: 'tip' },
					items: [
						{ label: 'Pick a Setup', link: '/quick-start/pick-setup' },
					]
				},
				{
					label: 'Project Management',
					items: [
						{ label: 'Overview', link: '/project-management/overview' },
						{ label: 'Users & Invitations', link: '/project-management/users-and-invitations' },
						{ label: 'Roles & Permissions', link: '/project-management/permissions' },
					]
				},
				{
					label: 'Website Scenario',
					items: [
						{ label: 'Overview', link: '/website-scenario/overview' },
						{ label: 'Duplicate a Scenario', link: '/website-scenario/duplicate-test' },
						{ label: 'Statuses', link: '/website-scenario/statuses' },
						{ label: 'Audit SSL', link: '/website-scenario/audit-ssl' },
						{ label: 'Extra Headers', link: '/website-scenario/extra-headers' },
						{ label: 'Alarm and Notifications', link: '/website-scenario/alarm-notifications' },
						{ label: 'Location', link: '/website-scenario/location' },
						{ label: 'Test Browser', link: '/website-scenario/test-browser' },
						{ label: 'Page Structure Flexibility', link: '/website-scenario/page-structure-flexibility' },
						{ label: 'Performance Audit', link: '/website-scenario/performance-audit' },
						{ label: 'Pixel Comparison', link: '/website-scenario/pixel-comparison' },
						{ 
							label: 'Session Player',
							items: [
								{ label: 'Overview', link: '/session-player/overview' },				
								{ label: 'Session Timeline', link: '/session-player/session-timeline' },
								{ label: 'Side-by-side Compare', link: '/session-player/side-by-side-compare' },
								{ label: 'Combine Screens', link: '/session-player/combine-screens' },
								{ label: 'Parallel Compare', link: '/session-player/parallel-compare' },
							]
						},
						{
							label: 'Codeless Recorder',
							items: [
								{ label: 'Overview', link: '/codeless-recorder/overview' },
								{ label: 'Ignored Zones', link: '/codeless-recorder/ignored-zones' },
								{ label: 'Navigation Errors', link: '/codeless-recorder/navigation-errors' },
								{ label: 'Recorder Modes', link: '/codeless-recorder/recorder-modes' },
								{ label: 'Live Screen', link: '/codeless-recorder/live-screen' },
								{ label: 'Session Timeline', link: '/codeless-recorder/session-timeline' },
								{ label: 'Event Preview', link: '/codeless-recorder/event-preview' },
								{ label: 'Replay and Regenerate', link: '/codeless-recorder/replay-and-regenerate' },
								{
									label: 'Recorder Actions',
									collapsed: true,
									items: [
										{ label: 'AI Assistant', link: '/codeless-recorder/ai-assistant' },
										{ label: 'Authentication (OATH)', link: '/codeless-recorder/session-oath' },
										{ label: "Change a Step's Secret", link: '/codeless-recorder/change-step-secret' },
										{ label: 'Text Paste', link: '/codeless-recorder/text-paste' },
										{ label: 'Compare Screen Fragment', link: '/codeless-recorder/image-checker' },
										{ label: 'History Navigation', link: '/codeless-recorder/history-navigation' },
										{ label: 'Insert Secret', link: '/codeless-recorder/insert-secret' },
										{ label: 'Masked Fields', link: '/codeless-recorder/masked-fields' },
										{ label: 'Mouse Left Click', link: '/codeless-recorder/mouse-click' },
										{ label: 'Mouse Hover', link: '/codeless-recorder/mouse-hover' },
										{ label: 'Movie Checker', link: '/codeless-recorder/movie-checker' },
										{ label: 'Pauses', link: '/codeless-recorder/pauses' },
										{ label: 'Received Files', link: '/codeless-recorder/received-files' },
										{ label: 'Screenshots', link: '/codeless-recorder/screenshots' },
										{ label: 'Scroll', link: '/codeless-recorder/scroll' },
										{ label: 'Typing and Special Keys', link: '/codeless-recorder/typing-and-special-keys' },
										{ label: 'Text Checker', link: '/codeless-recorder/text-checker' },
									]
								},
							]
						},
		
					]
				},
				{
					label: 'Website Availability',
					items: [
						{ label: 'Overview', link: '/website-availability/overview' },
						{ label: 'Duplicate a Website Availability', link: '/website-availability/duplicate-test' },
						{ label: 'Statuses', link: '/website-availability/statuses' },
						{ label: 'Audit HTTP', link: '/website-availability/audit-http' },
						{ label: 'Audit SSL', link: '/website-availability/audit-ssl' },
						{ label: 'Extra Headers', link: '/website-availability/extra-headers' },
						{ label: 'Alarm and Notifications', link: '/website-availability/alarm-notifications' },
						{ label: 'Location', link: '/website-availability/location' },
						{ label: 'Performance', link: '/website-availability/performance' },
					]
				},
				{
					label: 'Website Vitals',
					items: [
						{ label: 'Overview', link: '/website-vitals/overview' },
						{ label: 'Duplicate a Website Vitals ', link: '/website-vitals/duplicate-test' },
						{ label: 'Statuses', link: '/website-vitals/statuses' },
						{ label: 'Extra Headers', link: '/website-vitals/extra-headers' },
						{ label: 'Alarm and Notifications', link: '/website-vitals/alarm-notifications' },
						{ label: 'Location', link: '/website-vitals/location' },
						{ label: 'Metrics', link: '/website-vitals/metrics' },
					]
				},
					{
						label: 'DNS Test',
						items: [
							{ label: 'Overview', link: '/dns-test/overview' },
							{ label: 'Create a DNS Test', link: '/dns-test/create-test' },
							{ label: 'DNS Records', link: '/dns-test/dns-records' },
							{ label: 'Domain Expiration', link: '/dns-test/domain-expiration' },
							{ label: 'Duplicate a DNS Test', link: '/dns-test/duplicate-test' },
							{ label: 'Statuses', link: '/dns-test/statuses' },
							{ label: 'Alarm and Notifications', link: '/dns-test/alarm-notifications' },
							{ label: 'Location', link: '/dns-test/location' },
						]
					},
				{
					label: 'Secrets',
					items: [
						{ label: 'Overview', link: '/secrets/overview' },
						{ label: 'Manage Secrets', link: '/secrets/manage-secrets' },
						{ label: 'Troubleshooting', link: '/secrets/troubleshooting' },
					]
				},
				{
					label: 'Integration',
					collapsed: true,
					items: [
						{ label: 'API', link: '/integration/api' },
						{ label: 'Bot management (Cloudflare)', link: '/integration/bot-management' },
						{ label: 'Emails', link: '/integration/emails' },
						{ label: 'Jira', link: '/integration/jira' },
						{ label: 'Network Monitoring (PRTG)', link: '/integration/network-monitoring' },
						{ label: 'Slack', link: '/integration/slack' },
						{ label: 'Telegram', link: '/integration/telegram' },
						{ label: 'Webhooks', link: '/integration/webhooks' },
					]
				},
				{
					label: 'Support',
					collapsed: true,
					items: [
						{ label: 'Bug Reports', link: '/support/bug-reports' },
					]
				},
				...(process.env.NODE_ENV !== 'production'
					? [
							{
								label: 'Showcase',
								badge: /** @type {const} */ ({ text: 'Dev only', variant: 'danger' }),
								collapsed: true,
								autogenerate: { directory: 'doc-showcase' },
							},
					  ]
					: []),
			],
		}),
	],
});
