import { ExitIcon, GearIcon } from '@radix-ui/react-icons';
import {
	Avatar,
	Button,
	Flex,
	Popover,
	Link as RadixLink,
	Separator,
	Text
} from '@radix-ui/themes';
import type { JSX } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/auth.hook';
import { Roles } from '../features/auth/auth.types';
import { AdminMonitorIcon } from './icons/AdminMonitorIcon';
import { CompanyIcon } from './icons/CompanyIcon';
import { ListTodoIcon } from './icons/ListTodoIcon';
import { ServerIcon } from './icons/ServerIcon';
import { UsersIcon } from './icons/UsersIcon';

const MenuLink = (to: string, icon: JSX.Element, label: string): JSX.Element => {
	return (
		<RadixLink asChild size="2">
			<RouterLink to={to}>
				<Flex align="center" gap="1">
					{icon}
					{label}
				</Flex>
			</RouterLink>
		</RadixLink>
	);
};

const AuthMenu = (): JSX.Element => {
	const { signOut, user } = useAuth();
	const navigate = useNavigate();

	const handleLogout = (): void => {
		navigate('/', { replace: true });
		setTimeout(() => signOut(), 100); // Delay to ensure navigation occurs before logout
	};

	const handleLogin = (): void => {
		navigate('/login');
	};

	return user ? (
		<Popover.Root>
			<Popover.Trigger>
				<Button color="indigo" radius="full" variant="soft" highContrast>
					{user.name}
					<Avatar radius="full" size="1" variant="solid" fallback={user.name.charAt(0)} />
					{/* TODO: user profiles are created by auth.on_auth_user_created trigger. Check if it works correctly after signup */}
				</Button>
			</Popover.Trigger>
			<Popover.Content asChild size="1" align="end">
				<Flex direction="column" p="0" minWidth="220px">
					<Flex direction="column" p="4" gap="2">
						<Text size="2" weight="medium">
							{user.name}
						</Text>
						<Text size="1">{user.email}</Text>
						{user.company && <Text size="1">{user.company.name}</Text>}
					</Flex>
					<Separator size="4" />
					<Flex direction="column" p="4" gap="2">
						{MenuLink('/my-company', <CompanyIcon />, 'My Company Home')}
						{MenuLink('/account', <GearIcon />, 'Account')}
					</Flex>
					<Separator size="4" />
					{user.roles.includes(Roles.PlatformAdmin) && (
						<Flex direction="column" p="4" gap="2">
							<Text size="2" weight="medium">
								Platform Admin
							</Text>
							{MenuLink(
								'/admin-monitoring',
								<AdminMonitorIcon />,
								'Admin Monitoring'
							)}
							{MenuLink('/admin-services', <ServerIcon />, 'Admin Services')}
							{MenuLink('/admin-users', <UsersIcon />, 'Admin Users')}
							{MenuLink('/job-queue', <ListTodoIcon />, 'Job Queue')}
						</Flex>
					)}
					<Button variant="solid" color="ruby" onClick={handleLogout}>
						<ExitIcon />
						Sign Out
					</Button>
				</Flex>
			</Popover.Content>
		</Popover.Root>
	) : (
		<Button variant="ghost" onClick={handleLogin}>
			Sign In
		</Button>
	);
};

export default AuthMenu;
