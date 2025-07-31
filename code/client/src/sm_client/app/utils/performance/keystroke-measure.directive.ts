import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { PerformanceMonitorService } from './performance-monitor.service';

/**
 * Directive to measure keystroke response time
 * Apply to input elements to automatically measure and record responsiveness
 * 
 * Usage: <input keystrokeMeasure="componentName" inputId="fieldName">
 */
@Directive({
  selector: '[keystrokeMeasure]'
})
export class KeystrokeMeasureDirective implements OnInit, OnDestroy {
  @Input('keystrokeMeasure') componentName = 'unknown-component';
  @Input() inputId = 'unknown-input';
  @Input() sampleRate = 1; // Measure 1 in X keystrokes (default: every keystroke)
  
  private keystrokeCount = 0;
  private boundInputListener: EventListener;
  private pendingAnimationFrames: Map<number, {timestamp: number}> = new Map();
  private isDestroyed = false;
  private frameCleanupInterval: number | null = null;

  constructor(
    private elementRef: ElementRef<HTMLInputElement | HTMLTextAreaElement>,
    private performanceService: PerformanceMonitorService
  ) {
    // Bind the event listener to this instance (better practice for cleanup)
    this.boundInputListener = this.measureKeystrokeResponse.bind(this);
  }

  ngOnInit(): void {
    const element = this.elementRef.nativeElement;
    
    // Add event listener
    if (element) {
      element.addEventListener('input', this.boundInputListener);
    }
    
    // Set up frame cleanup interval to catch any lingering frames
    // This acts as a safety mechanism in case normal cleanup fails
    this.frameCleanupInterval = window.setInterval(() => {
      if (this.isDestroyed) {
        if (this.frameCleanupInterval !== null) {
          clearInterval(this.frameCleanupInterval);
          this.frameCleanupInterval = null;
        }
        return;
      }
      
      // Check for stale animation frames (older than 5 seconds)
      const now = Date.now();
      const staleDuration = 5000; // 5 seconds
      
      for (const [id, data] of this.pendingAnimationFrames.entries()) {
        if (now - data.timestamp > staleDuration) {
          // Cancel stale frame
          try {
            cancelAnimationFrame(id);
          } catch (err) {
            // Ignore errors during cleanup
          }
          // Remove from tracking map
          this.pendingAnimationFrames.delete(id);
        }
      }
    }, 10000); // Check every 10 seconds
  }

  ngOnDestroy(): void {
    // Set destroyed flag first to prevent new operations
    this.isDestroyed = true;
    
    // Remove event listener
    if (this.elementRef?.nativeElement) {
      try {
        this.elementRef.nativeElement.removeEventListener('input', this.boundInputListener);
      } catch (err) {
        // Silently handle errors during cleanup
      }
    }
    
    // Clear cleanup interval
    if (this.frameCleanupInterval !== null) {
      try {
        clearInterval(this.frameCleanupInterval);
      } catch (err) {
        // Silently handle errors during cleanup
      }
      this.frameCleanupInterval = null;
    }
    
    // Cancel any pending animation frames with extra safety
    if (this.pendingAnimationFrames.size > 0) {
      // Make a copy to avoid modification issues during iteration
      const frameIds = Array.from(this.pendingAnimationFrames.keys());
      
      for (const id of frameIds) {
        try {
          if (id) cancelAnimationFrame(id);
        } catch (err) {
          // Silently handle errors during cleanup
        } finally {
          // Always remove from Map
          this.pendingAnimationFrames.delete(id);
        }
      }
    }
  }

  /**
   * Safely schedule an animation frame with tracking for cleanup
   * @param callback Function to execute in animation frame
   * @returns Animation frame ID
   */
  private safeRequestAnimationFrame(callback: FrameRequestCallback): number {
    // Don't schedule if directive is being destroyed
    if (this.isDestroyed) return 0;
    
    // Create a frame ID reference
    const id = requestAnimationFrame((timestamp) => {
      // Critical section - use try/finally to ensure frame is removed from tracking
      try {
        // Remove from tracking map first
        this.pendingAnimationFrames.delete(id);
        
        // Only execute if not destroyed
        if (!this.isDestroyed) {
          try {
            callback(timestamp);
          } catch (err) {
            console.error('Error in animation frame callback:', err);
          }
        }
      } catch (err) {
        console.error('Error managing animation frame:', err);
      }
    });
    
    // Track the animation frame with timestamp for cleanup
    // This allows detection of stale frames that were never executed
    if (id && !this.isDestroyed) {
      this.pendingAnimationFrames.set(id, { timestamp: Date.now() });
    }
    
    return id;
  }

  private measureKeystrokeResponse(event: Event): void {
    // Simple early return if destroyed or not at sample rate
    if (this.isDestroyed) return;
    if (++this.keystrokeCount % this.sampleRate !== 0) return;
    
    const startTime = performance.now();
    
    // Use a single animation frame for measurement
    this.safeRequestAnimationFrame(() => {
      if (!this.isDestroyed) {
        const responseTime = performance.now() - startTime;
        try {
          this.performanceService.recordKeystrokeResponse(
            this.componentName,
            this.inputId,
            responseTime
          );
        } catch (err) {
          // Silent error handling to prevent affecting functionality
        }
      }
    });
  }
}