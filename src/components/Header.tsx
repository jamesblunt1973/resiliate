import { DesktopIcon, MoonIcon, SunIcon } from '@radix-ui/react-icons';
import {
	Badge,
	Box,
	Flex,
	HoverCard,
	IconButton,
	Link as RadixLink,
	Text,
	Tooltip
} from '@radix-ui/themes';
import type { JSX } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useTheme } from '../features/theme/theme.hook';
import AuthMenu from './AuthMenu';
import styles from './MainLayout.module.css';

const Header = (): JSX.Element => {
	const { mode, toggle } = useTheme();

	const icon = mode === 'light' ? <SunIcon /> : mode === 'dark' ? <MoonIcon /> : <DesktopIcon />;

	const label =
		mode === 'light' ? 'Light theme' : mode === 'dark' ? 'Dark theme' : 'System theme';

	const betaLabel =
		'Resiliate is currently in beta. Its data is highly AI generated. Expect hallucinations and incorrect data. Do help us improve.';

	return (
		<Box asChild className={styles.header}>
			<header>
				<Flex align="center" justify="between" py="4" px={{ lg: '6', md: '4', sm: '2' }}>
					<Flex align="center" gap="4">
						<RouterLink to="/">
							<Flex align="center">
								<img height={32} width={32} src="/logo.png" alt="Logo" />
								<Text className={styles.headerTitle}>Resiliate</Text>
							</Flex>
						</RouterLink>
					</Flex>

					<Flex align="center" gap="4">
						<HoverCard.Root>
							<HoverCard.Trigger>
								<Badge variant="solid" size="1" radius="full">
									BETA
								</Badge>
							</HoverCard.Trigger>
							<HoverCard.Content maxWidth="300px">
								<Text as="p" size="1" mb="2">
									{betaLabel}
								</Text>
								<RadixLink asChild size="2">
									<RouterLink to="/terms">Terms of Services</RouterLink>
								</RadixLink>
							</HoverCard.Content>
						</HoverCard.Root>
						<Tooltip content={label}>
							<IconButton variant="ghost" onClick={toggle} aria-label="Toggle theme">
								{icon}
							</IconButton>
						</Tooltip>
						<AuthMenu />
					</Flex>
				</Flex>
			</header>
		</Box>
	);
};

export default Header;
