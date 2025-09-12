import axios, { AxiosInstance, AxiosResponse } from 'axios';

// Create axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Types for our API responses
export interface Customer {
  id: number;
  name: string;
  address: string;
  email: string;
  phone: string;
  iban: string;
  customerCategory?: {
    code: string;
    description: string;
  };
}

export interface Employee {
  id: number;
  name: string;
  address: string;
  email: string;
  phone: string;
  department?: {
    code: string;
    description: string;
  };
}

export interface Supplier {
  id: number;
  name: string;
  address: string;
  email: string;
  phone: string;
}

// API service class
export class ApiService {
  // Customer endpoints
  static async getCustomers(searchText?: string): Promise<Customer[]> {
    const params = searchText ? { SearchText: searchText } : {};
    const response = await apiClient.get('/customer/list', { params });
    return response.data;
  }

  // Employee endpoints
  static async getEmployees(searchText?: string): Promise<Employee[]> {
    const params = searchText ? { SearchText: searchText } : {};
    const response = await apiClient.get('/employees/list', { params });
    return response.data;
  }

  // Supplier endpoints
  static async getSuppliers(searchText?: string): Promise<Supplier[]> {
    const params = searchText ? { SearchText: searchText } : {};
    const response = await apiClient.get('/suppliers/list', { params });
    return response.data;
  }
}

export default apiClient;
