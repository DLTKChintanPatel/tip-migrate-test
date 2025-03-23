import { Injectable, OnDestroy } from '@angular/core';

/**
 * Interface for tracked timeout
 */
interface TrackedTimeout {
  id: number;
  timeoutRef: any;
  componentId?: string;
}

/**
 * Service to manage and automatically clean up timeouts
 */
@Injectable({
  providedIn: 'root'
})
export class TimeoutManagerService implements OnDestroy {
  private timeouts: TrackedTimeout[] = [];
  private lastId = 0;

  constructor() {}

  /**
   * Creates a managed timeout that will be automatically cleared 
   * when the service is destroyed or when the component is cleaned up
   * 
   * @param callback Function to execute after delay
   * @param delay Time in milliseconds to delay execution
   * @param componentId Optional ID to associate timeout with a specific component
   * @returns A timeout ID that can be used to manually clear the timeout
   */
  setTimeout(callback: Function, delay: number, componentId?: string): number {
    const id = ++this.lastId;
    
    const timeoutRef = setTimeout(() => {
      // Execute callback
      callback();
      
      // Remove from tracked timeouts
      this.clearTimeout(id);
    }, delay);
    
    // Track the timeout
    this.timeouts.push({
      id,
      timeoutRef,
      componentId
    });
    
    return id;
  }

  /**
   * Clears a specific timeout by ID
   * @param id The timeout ID to clear
   * @returns true if timeout was found and cleared, false otherwise
   */
  clearTimeout(id: number): boolean {
    const index = this.timeouts.findIndex(t => t.id === id);
    
    if (index >= 0) {
      const timeout = this.timeouts[index];
      clearTimeout(timeout.timeoutRef);
      this.timeouts.splice(index, 1);
      return true;
    }
    
    return false;
  }

  /**
   * Clears all timeouts associated with a specific component
   * @param componentId The component ID
   */
  clearComponentTimeouts(componentId: string): void {
    // Find all timeouts for this component
    const componentTimeouts = this.timeouts.filter(t => t.componentId === componentId);
    
    // Clear each timeout
    componentTimeouts.forEach(timeout => {
      clearTimeout(timeout.timeoutRef);
    });
    
    // Remove from tracked timeouts
    this.timeouts = this.timeouts.filter(t => t.componentId !== componentId);
  }

  /**
   * Cleanup when service is destroyed
   */
  ngOnDestroy(): void {
    // Clear all timeouts
    this.timeouts.forEach(timeout => {
      clearTimeout(timeout.timeoutRef);
    });
    
    this.timeouts = [];
  }
}