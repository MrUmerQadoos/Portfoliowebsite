import { useDataStore } from '../store/DataStore';

export type Project = {
  id: string;
  number: string;
  category: string;
  name: string;
  tech: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
};

export type Service = {
  id: string;
  number: string;
  name: string;
  description: string;
};

export function useAdminStore() {
  return useDataStore();
}
