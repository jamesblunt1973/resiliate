import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import { Box, Flex, Popover, Text, TextField } from '@radix-ui/themes';
import type { JSX } from 'react';
import styles from './MainLayout.module.css';

const Lookup = (): JSX.Element => {
	return (
		<Popover.Root>
			<Popover.Trigger>
				<Box className={styles.lookup}>
					<TextField.Root
						radius="full"
						size="3"
						placeholder="Enter URL or company name to view Digital Resilience Report">
						<TextField.Slot>
							<MagnifyingGlassIcon height="24" width="24" />
						</TextField.Slot>
					</TextField.Root>
				</Box>
			</Popover.Trigger>
			<Popover.Content asChild>
				<Flex direction="column">
					<Box asChild p="2">
						<Text align="center" size="2">
							Start typing to search...
						</Text>
					</Box>
				</Flex>
			</Popover.Content>
		</Popover.Root>
	);
};

export default Lookup;
