// src/services/authApi.ts

const API_BASE_URL = 'http://localhost:8000';

export interface UserData {
  _id: string;
  email: string;
  role: 'farmer' | 'lab_expert' | 'admin';
  created_at: string;
  is_active: boolean;
}

export interface SignupRequest {
  email: string;
  password: string;
  role: 'farmer' | 'lab_expert' | 'admin';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: UserData;
}

export interface ApiError {
  detail?: string;
  message?: string;
}

/**
 * Sign up a new user
 */
export async function signup(data: SignupRequest): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({}));
      throw new Error(
        errorData.detail || 
        errorData.message || 
        'Signup failed'
      );
    }

    const result: AuthResponse = await response.json();
    
    // Store token and user data in localStorage
    localStorage.setItem('access_token', result.access_token);
    localStorage.setItem('user', JSON.stringify(result.user));
    
    return result;
  } catch (error) {
    console.error('Signup error:', error);
    throw error;
  }
}

/**
 * Login user
 */
export async function login(data: LoginRequest): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({}));
      throw new Error(
        errorData.detail || 
        errorData.message || 
        'Login failed'
      );
    }

    const result: AuthResponse = await response.json();
    
    // Store token and user data in localStorage
    localStorage.setItem('access_token', result.access_token);
    localStorage.setItem('user', JSON.stringify(result.user));
    
    return result;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  try {
    const token = localStorage.getItem('access_token');
    
    if (token) {
      // Call logout endpoint (optional, for logging purposes)
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }).catch(() => {
        // Ignore errors, we're logging out anyway
      });
    }
    
    // Clear local storage
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    
  } catch (error) {
    console.error('Logout error:', error);
    // Clear local storage even if API call fails
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }
}

/**
 * Get current user info from token
 */
export async function getCurrentUser(): Promise<UserData> {
  try {
    const token = localStorage.getItem('access_token');
    
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        throw new Error('Session expired. Please login again.');
      }
      
      throw new Error('Failed to get user info');
    }

    const user: UserData = await response.json();
    
    // Update stored user data
    localStorage.setItem('user', JSON.stringify(user));
    
    return user;
  } catch (error) {
    console.error('Get current user error:', error);
    throw error;
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  const token = localStorage.getItem('access_token');
  return !!token;
}

/**
 * Get stored user data
 */
export function getStoredUser(): UserData | null {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

/**
 * Get auth token
 */
export function getAuthToken(): string | null {
  return localStorage.getItem('access_token');
}