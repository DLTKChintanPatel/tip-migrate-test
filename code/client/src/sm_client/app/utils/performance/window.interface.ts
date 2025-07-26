/**
 * Interface extending Window with requestIdleCallback API
 */

export interface IdleDeadline {
  didTimeout: boolean;
  timeRemaining: () => number;
}

export interface IdleRequestOptions {
  timeout?: number;
}

export interface WindowWithIdleCallback extends Window {
  requestIdleCallback: (
    callback: (deadline: IdleDeadline) => void,
    options?: IdleRequestOptions
  ) => number;
  
  cancelIdleCallback: (handle: number) => void;
}

/**
 * Safely check if window has requestIdleCallback
 * @returns True if window has requestIdleCallback
 */
export function hasIdleCallback(): boolean {
  return typeof window !== 'undefined' && 
         'requestIdleCallback' in window;
}

/**
 * Get window as WindowWithIdleCallback if available
 * @returns Window with idle callback or null
 */
export function getIdleCallbackWindow(): WindowWithIdleCallback | null {
  if (hasIdleCallback()) {
    return window as WindowWithIdleCallback;
  }
  return null;
}