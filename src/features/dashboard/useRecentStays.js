import { useQuery } from "@tanstack/react-query";
import { subDays } from "date-fns";
import { useSearchParams } from "react-router-dom";
import { getStaysAfterDate } from "../../services/apiBookings";

export function useRecentStays() {
  const [searchPaprams] = useSearchParams();

  const numDays = !searchPaprams.get('last') ? 7 : Number(searchPaprams.get('last'));

  const queryDate = subDays(new Date(), numDays).toISOString();

  const { isLoading, data: stays } = useQuery({
    queryFn: () => getStaysAfterDate(queryDate),
    queryKey: ["stays", `last-${numDays}`]
  })

  const confirmedStays = stays?.filter(stay => stay.status === 'checked-in' || stays.status === 'checked-out');

  return { isLoading, stays, confirmedStays, numDays }
}