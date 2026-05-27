import { Box, Flex, Link as RadixLink, Separator, Text } from '@radix-ui/themes';
import React, { type JSX } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import styles from './MainLayout.module.css';

const FooterLink = (to: string, label: string): JSX.Element => {
	return (
		<RadixLink asChild size="1" highContrast>
			<RouterLink to={to}>{label}</RouterLink>
		</RadixLink>
	);
};

const Footer: React.FC = () => {
	const currentYear = new Date().getFullYear();

	return (
		<Box asChild p="3" className={styles.footer}>
			<footer>
				<Flex justify="center" wrap="wrap" align="center" gap="4" pb="2">
					{FooterLink('/landing', 'Home')}
					{FooterLink('/landing-digital-sovereignty', 'Digital Sovereignty')}
					{FooterLink('/landing-resilience-improvement-plan', 'Digital Resilience')}
					{FooterLink('/landing-vendor-map', 'Vendor Maps')}
					{FooterLink('/landing-quick-vendor-dd', 'Quick Vendor DD')}
					<Separator orientation="vertical" />
					{FooterLink('/how-it-works', 'How it Works')}
					{FooterLink('/pricing', 'Pricing')}
					{FooterLink('/faq', 'FAQ')}
					<Separator orientation="vertical" />
					{FooterLink('/security', 'Security')}
					{FooterLink('/privacy', 'Privacy')}
					{FooterLink('/terms', 'Terms')}
				</Flex>
				<Flex asChild justify="center">
					<Text as="div" color="gray" size="1">
						©{currentYear} Celanin Projects ApS
					</Text>
				</Flex>
			</footer>
		</Box>
	);
};

export default Footer;
