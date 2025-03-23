import { Directive, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { TimeoutManagerService } from '../common/TimeoutManagerService/timeout-manager.service';
import BaseComponentController from './baseComponent.controller';
import { TipSharedService } from "../sharedTools/tipSharedService.service";
import { v4 as uuidv4 } from 'uuid'; // Add uuid dependency if needed

/**
 * Abstract component that extends BaseComponentController to handle
 * automatic cleanup of HTTP subscriptions and timeouts.
 * 
 * This component should be extended by feature components that need
 * automatic resource cleanup.
 */
@Directive()
export abstract class AbstractComponent extends BaseComponentController implements OnInit {
  private componentId: string;
  protected httpSubscriptions: Subscription[] = [];
  
  constructor(public name: string, public tipSharedService: TipSharedService, domain: DomainInterface|null, protected timeoutManager?: TimeoutManagerService) {
    super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
    // Generate unique component ID for timeout tracking
    this.componentId = uuidv4();
  }

  ngOnInit(): void {
    // Override in child components if needed
  }

  /**
   * Sets a timeout that will be automatically cleared when component is destroyed
   * @param callback Function to execute after delay
   * @param delay Time in milliseconds to delay execution
   * @returns Timeout ID that can be used to manually clear the timeout
   */
  protected setTimeout(callback: Function, delay: number): number {
    if (this.timeoutManager) {
      return this.timeoutManager.setTimeout(callback, delay, this.componentId);
    } else {
      // Fallback to native setTimeout if service not available
      const timeoutRef = setTimeout(() => callback(), delay);
      return timeoutRef as any; // Cast to number for consistent return type
    }
  }

  /**
   * Clears a timeout
   * @param timeoutId ID of the timeout to clear
   */
  protected clearTimeout(timeoutId: number): void {
    if (this.timeoutManager) {
      this.timeoutManager.clearTimeout(timeoutId);
    } else {
      // Fallback to native clearTimeout
      clearTimeout(timeoutId);
    }
  }

  /**
   * Adds HTTP subscription to tracking for automatic cleanup
   * @param subscription The subscription to track
   */
  protected trackHttpSubscription(subscription: Subscription): Subscription {
    if (subscription) {
      this.httpSubscriptions.push(subscription);
    }
    return subscription;
  }

  /**
   * Extended onDestroy method that handles cleanup of:
   * 1. Event subscriptions (from parent)
   * 2. HTTP subscriptions
   * 3. Timeouts
   */
  ngOnDestroy(): void {
    // Call parent's onDestroy first
    console.log("calling onDestroy from abstract.");
    super.onDestroy();
    
    // Clean up HTTP subscriptions
    console.log("Clean up HTTP subscriptions");
    if (this.httpSubscriptions && this.httpSubscriptions.length > 0) {
      this.httpSubscriptions.forEach(subscription => {
        if (subscription && !subscription.closed && typeof subscription.unsubscribe === 'function') {
          subscription.unsubscribe();
        }
      });
      this.httpSubscriptions = [];
    }
    
    console.log("Clean up timeouts via the timeout manager service");
    // Clean up timeouts via the timeout manager service
    if (this.timeoutManager) {
      this.timeoutManager.clearComponentTimeouts(this.componentId);
    }
  }
}