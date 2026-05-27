import { Button } from '@radix-ui/themes';
import type { JSX } from 'react';
import { useCompanies } from '../company.hook';
import styles from './Company.module.css';
import { CompanyCard } from './CompanyCard';
export const CompanyList = (): JSX.Element => {
	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } = useCompanies();

	if (status === 'pending') {
		return <div>Loading companies…</div>;
	}

	if (status === 'error') {
		return <div>Failed to load companies</div>;
	}

	return (
		<div className={styles.layout}>
			<div className={styles.gridLayout}>
				{data.pages
					.flatMap(page => page.items)
					.map(company => (
						<CompanyCard key={company.id} company={company} />
					))}
			</div>

			{hasNextPage && (
				<Button
					variant="soft"
					onClick={() => fetchNextPage()}
					disabled={isFetchingNextPage}>
					{isFetchingNextPage ? 'Loading…' : 'Show more'}
				</Button>
			)}
		</div>
	);
};
