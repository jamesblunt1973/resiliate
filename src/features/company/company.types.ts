import type { Tables } from '../../lib/database/types';

type CompanyRow = Tables<'companies'>;

type ResilienceSummary = {
	total_vendors: number;
	dr_score: number;
	vendors_distribution: VendorsDistribution;
};

export type VendorsDistribution = Array<{ hq_country: string; company_count: number }>;

export type Company = Omit<CompanyRow, 'resilience_summary'> & {
	resilience_summary: ResilienceSummary;
};

export type CompanyPage = {
	items: Company[];
	nextCursor?: number;
};

export type CompanyPaginginatedQueryResult = {
	pageParams: number[];
	pages: {
		items: Company[];
		nextCursor?: number;
	}[];
};
