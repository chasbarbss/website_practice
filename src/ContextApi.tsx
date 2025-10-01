import {
  createContext,
  useState,
  useEffect,
  useContext,
  type ReactNode,
} from "react";
import axios from "axios";

// Define the types for your Hero data
interface HeroData {
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  id: number;
}

// Define the types for your Service data
interface ServiceData {
  id: number;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
}

// Define the context state type
interface AppContextState {
  heroData: HeroData[];
  serviceData: ServiceData[];
  loading: boolean;
  servicesLoading: boolean;
  error: string | null;
  servicesError: string | null;
}

// Create context with default values
const AppContext = createContext<AppContextState>({
  heroData: [],
  serviceData: [],
  loading: false,
  servicesLoading: false,
  error: null,
  servicesError: null,
});

// Custom hook to use the context
export const useAppContext = () => useContext(AppContext);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  const [state, setState] = useState<AppContextState>({
    heroData: [],
    serviceData: [],
    loading: true,
    servicesLoading: true,
    error: null,
    servicesError: null,
  });

  // Fetch hero data
  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        setState((prevState) => ({ ...prevState, loading: true }));

        const response = await axios.get(
          "http://localhost/homewallet/wp-json/wp/v2/hero"
        );

        setState((prevState) => ({
          ...prevState,
          heroData: response.data as HeroData[],
          loading: false,
          error: null,
        }));
      } catch (error) {
        console.error("Error fetching hero data:", error);
        setState((prevState) => ({
          ...prevState,
          loading: false,
          error: "Failed to fetch hero data. Please try again later.",
        }));
      }
    };

    fetchHeroData();
  }, []);

  // Fetch service data
  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        setState((prevState) => ({ ...prevState, servicesLoading: true }));

        const response = await axios.get(
          "http://localhost/homewallet/wp-json/wp/v2/service"
        );

        setState((prevState) => ({
          ...prevState,
          serviceData: response.data as ServiceData[],
          servicesLoading: false,
          servicesError: null,
        }));
      } catch (error) {
        console.error("Error fetching service data:", error);
        setState((prevState) => ({
          ...prevState,
          servicesLoading: false,
          servicesError:
            "Failed to fetch service data. Please try again later.",
        }));
      }
    };

    fetchServiceData();
  }, []);

  return <AppContext.Provider value={state}>{children}</AppContext.Provider>;
};

export default AppContext;
