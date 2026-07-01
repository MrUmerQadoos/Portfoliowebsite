import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export interface ProjectData {
  id: string;
  number: string;
  category: string;
  name: string;
  tech: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
}

export interface ServiceData {
  id: string;
  number: string;
  name: string;
  description: string;
}

interface DataStore {
  projects: ProjectData[];
  services: ServiceData[];
  addProject: (p: Omit<ProjectData, 'id'>) => void;
  updateProject: (id: string, p: Omit<ProjectData, 'id'>) => void;
  deleteProject: (id: string) => void;
  addService: (s: Omit<ServiceData, 'id'>) => void;
  updateService: (id: string, s: Omit<ServiceData, 'id'>) => void;
  deleteService: (id: string) => void;
}

const DEFAULT_PROJECTS: ProjectData[] = [
  {
    id: 'p1',
    number: '01',
    category: 'AI Automation',
    name: 'WhatsApp AI Bot',
    tech: 'n8n · OpenAI · WhatsApp API · ElevenLabs · PostgreSQL',
    col1Image1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    col1Image2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    id: 'p2',
    number: '02',
    category: 'SaaS Product',
    name: 'Dential AI',
    tech: 'Next.js · Vapi.ai · OpenAI · Prisma · PostgreSQL · Stripe',
    col1Image1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    col1Image2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    id: 'p3',
    number: '03',
    category: 'Full Stack',
    name: 'ECO Survey Platform',
    tech: 'React.js · Express · MongoDB · JWT · Zustand · Multer',
    col1Image1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
    col1Image2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
];

const DEFAULT_SERVICES: ServiceData[] = [
  {
    id: 's1',
    number: '01',
    name: 'Full Stack Development',
    description:
      'Building scalable web applications with React.js, Next.js, Node.js, and PostgreSQL — delivering 7+ production apps with 30% faster feature turnaround.',
  },
  {
    id: 's2',
    number: '02',
    name: 'AI Automation',
    description:
      'Designing intelligent n8n pipelines for WhatsApp bots, RAG chatbots, and email responders — eliminating 100% of manual response overhead.',
  },
  {
    id: 's3',
    number: '03',
    name: 'AI Agent Development',
    description:
      'Building agentic AI systems using OpenAI, Langchain, and Vapi.ai that handle lead capture, qualification, booking, and follow-ups autonomously 24/7.',
  },
  {
    id: 's4',
    number: '04',
    name: 'API & Backend Engineering',
    description:
      'Architecting REST and GraphQL APIs with Node.js, Express, tRPC, and secure JWT/bcrypt auth — integrated with MongoDB, PostgreSQL, and Supabase.',
  },
  {
    id: 's5',
    number: '05',
    name: 'SaaS Product Development',
    description:
      'End-to-end SaaS builds with Stripe billing, multi-role RBAC, and AI-powered features — from dental clinic platforms to e-commerce and POS systems.',
  },
];

const DataStoreContext = createContext<DataStore | null>(null);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function DataStoreProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<ProjectData[]>(() =>
    loadFromStorage('portfolio_projects', DEFAULT_PROJECTS)
  );
  const [services, setServices] = useState<ServiceData[]>(() =>
    loadFromStorage('portfolio_services', DEFAULT_SERVICES)
  );

  useEffect(() => {
    saveToStorage('portfolio_projects', projects);
  }, [projects]);

  useEffect(() => {
    saveToStorage('portfolio_services', services);
  }, [services]);

  const addProject = useCallback((p: Omit<ProjectData, 'id'>) => {
    setProjects((prev) => [...prev, { ...p, id: crypto.randomUUID() }]);
  }, []);

  const updateProject = useCallback((id: string, p: Omit<ProjectData, 'id'>) => {
    setProjects((prev) => prev.map((item) => (item.id === id ? { ...p, id } : item)));
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addService = useCallback((s: Omit<ServiceData, 'id'>) => {
    setServices((prev) => [...prev, { ...s, id: crypto.randomUUID() }]);
  }, []);

  const updateService = useCallback((id: string, s: Omit<ServiceData, 'id'>) => {
    setServices((prev) => prev.map((item) => (item.id === id ? { ...s, id } : item)));
  }, []);

  const deleteService = useCallback((id: string) => {
    setServices((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <DataStoreContext.Provider
      value={{
        projects,
        services,
        addProject,
        updateProject,
        deleteProject,
        addService,
        updateService,
        deleteService,
      }}
    >
      {children}
    </DataStoreContext.Provider>
  );
}

export function useDataStore() {
  const ctx = useContext(DataStoreContext);
  if (!ctx) throw new Error('useDataStore must be used within DataStoreProvider');
  return ctx;
}
