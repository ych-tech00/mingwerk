import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "../lib/queryClient";

type AppProviderProps = {
  children: React.ReactNode;
};
const AppProviders = ({ children }: AppProviderProps) => {
    return(
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
};
export default AppProviders;
