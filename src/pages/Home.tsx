import { Flex, Text } from '@radix-ui/themes';
import type { JSX } from 'react';
import Lookup from '../components/Lookup';
import { CompanyList } from '../features/company/components/CompanyList';

const Home = (): JSX.Element => {
	return (
		<Flex width="100%" direction="column" mt="8" gap="4" align="center">
			<Text size="7" weight="light">
				Lookup
			</Text>
			<Lookup />
			<Text size="3" mt="6" style={{ textTransform: 'uppercase ' }}>
				Recently Analyzed
			</Text>
			<CompanyList />
		</Flex>
	);
};

export default Home;
