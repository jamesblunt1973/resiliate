import { Flex } from '@radix-ui/themes';
import type { JSX } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import styles from './MainLayout.module.css';

const MainLayout = (): JSX.Element => {
	return (
		<Flex direction="column" className={styles.root}>
			{/* Header */}
			<Header />

			{/* Main */}
			<Flex asChild className={styles.main} p="4">
				<main>
					<Outlet />
				</main>
			</Flex>

			{/* Footer */}
			<Footer />
		</Flex>
	);
};

export default MainLayout;
