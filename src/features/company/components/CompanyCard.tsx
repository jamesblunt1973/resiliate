import { Badge, Box, Card, Flex, Text } from '@radix-ui/themes';
import type { JSX } from 'react';
import type { Company, VendorsDistribution } from '../company.types';
import styles from './Company.module.css';

type Props = {
	company: Company;
};

const COLORS = ['purple-9', 'blue-9', 'lime-9', 'gray-5'];

const getTopThreeCountries = (
	distributions: VendorsDistribution
): { topThree: VendorsDistribution; all: VendorsDistribution } => {
	if (distributions.length <= 3) {
		return {
			topThree: distributions,
			all: distributions
		};
	}

	const topThree = distributions.slice(0, 3);
	const rest = distributions.slice(3);

	const others = {
		hq_country: 'Others',
		company_count: rest.reduce((acc, curr) => acc + curr.company_count, 0)
	};

	return {
		topThree,
		all: [...topThree, others]
	};
};

const Distributions = ({ company }: { company: Company }): JSX.Element => {
	const distributions = getTopThreeCountries(company.resilience_summary.vendors_distribution);
	return (
		<>
			<Box className={styles.distribution} mt="4" mb="2">
				{distributions.all.map((d, i) => {
					let p = (d.company_count / company.resilience_summary.total_vendors) * 100;
					return (
						<div
							key={i}
							style={{
								width: `${p}%`,
								backgroundColor: `var(--${COLORS[i % COLORS.length]})`
							}}
							title={`${d.hq_country}: ${d.company_count} ${d.company_count === 1 ? 'vendor' : 'vendors'} (${p.toFixed()}%)`}
						/>
					);
				})}
			</Box>
			<Flex gap="2">
				{distributions.topThree.map((d, i) => {
					return (
						<Flex key={i} align="center" className={styles.legendItem} gap="1">
							<Box
								style={{
									backgroundColor: `var(--${COLORS[i % COLORS.length]})`
								}}></Box>
							<Text>
								{d.hq_country} ({d.company_count})
							</Text>
						</Flex>
					);
				})}
			</Flex>
		</>
	);
};

export const CompanyCard = ({ company }: Props): JSX.Element => {
	return (
		<Box width="300px" m="4">
			<Card asChild>
				<Box asChild p="5">
					<a href="#">
						<Flex className={styles.companyHeader} align="baseline" justify="between">
							<h3 className={styles.companyTitle}>{company.name}</h3>
							<Badge variant="solid" size="1" radius="full">
								{company.status}
							</Badge>
						</Flex>
						<p>HQ: {company.hq_country}</p>
						<p>Vendors: {company.resilience_summary.total_vendors}</p>
						<Distributions company={company} />
					</a>
				</Box>
			</Card>
		</Box>
	);
};
