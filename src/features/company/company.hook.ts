import { useInfiniteQuery, type UseInfiniteQueryResult } from '@tanstack/react-query';
import { fetchCompanies } from './company.service';
import type { CompanyPaginginatedQueryResult } from './company.types';

export const useCompanies = (): UseInfiniteQueryResult<CompanyPaginginatedQueryResult, unknown> => {
	return useInfiniteQuery({
		queryKey: ['companies'],
		queryFn: ({ pageParam }) => fetchCompanies({ pageParam }),
		initialPageParam: 0,
		getNextPageParam: lastPage => lastPage.nextCursor
	});
};
