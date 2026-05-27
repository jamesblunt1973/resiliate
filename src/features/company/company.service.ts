import { supabase } from '../../lib/database/client';
import { type Company, type CompanyPage } from './company.types';

const PAGE_SIZE = 6;

export async function fetchCompanies({
	pageParam = 0
}: {
	pageParam?: number;
}): Promise<CompanyPage> {
	const from = pageParam * PAGE_SIZE;
	const to = from + PAGE_SIZE;

	const { data, error } = await supabase
		.from('companies')
		.select('*')
		.order('created_at', { ascending: false })
		.range(from, to)
		.overrideTypes<Array<Company>, { merge: false }>();

	if (error) {
		throw error;
	}

	const hasNextPage = data.length > PAGE_SIZE;

	return {
		items: data.slice(0, PAGE_SIZE),
		nextCursor: hasNextPage ? pageParam + 1 : undefined
	};
}
