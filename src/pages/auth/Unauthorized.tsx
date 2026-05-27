import { InfoCircledIcon } from '@radix-ui/react-icons';
import { Box, Callout, Card, Text } from '@radix-ui/themes';
import type { JSX } from 'react';
import { useLocation } from 'react-router-dom';
import { RoleTitles, type Role } from '../../features/auth/auth.types';

const Unauthorized = (): JSX.Element => {
	const location = useLocation();

	const allowedRoles = location.state?.allowedRoles || [];

	return (
		<Box width="100%">
			<Card size="2" m="6">
				<Text as="div" size="5" mb="2" weight="medium">
					Access Denied
				</Text>
				<Callout.Root color="red">
					<Callout.Icon>
						<InfoCircledIcon />
					</Callout.Icon>
					<Callout.Text>
						You need{' '}
						{allowedRoles
							.map((role: Role) => <b key={role}>{RoleTitles[role]}</b>)
							.reduce((prev: string, curr: string) => [prev, ' or ', curr])}{' '}
						privileges to view this page.
					</Callout.Text>
				</Callout.Root>
			</Card>
		</Box>
	);
};

export default Unauthorized;
