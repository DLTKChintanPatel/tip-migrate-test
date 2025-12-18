import { inject } from '@angular/core';
import { CanDeactivateFn, Router } from '@angular/router';
import { CleanUpEvents, StateTransitionInfo } from '../components/baseComponent.controller';

/**
 * Interface for components that can be deactivated
 *
 * Implemented by components extending BaseComponentController via cleanup() method.
 */
export interface ComponentCanDeactivate {
  /**
   * Cleanup method called before navigation
   * @param eventType - Type of cleanup event
   * @param transitionInfo - Navigation transition information
   * @returns true to allow navigation, false to block, or Promise<boolean> for async validation
   */
  cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean>;
}

/**
 * Prevents navigation when component has unsaved changes
 *
 * Checks component's cleanup() method to determine if navigation should be blocked.
 * Replaces UI-Router's transitionService.onBefore hook from legacy implementation.
 *
 * Can be skipped by passing state in navigation:
 * this.navigate([...], { skipUnsavedChangesGuard: true })
 */
export const UnsavedChangesGuard: CanDeactivateFn<ComponentCanDeactivate> = (
  component: ComponentCanDeactivate,
  _currentRoute,
  currentState,
  nextState
) => {
  const router = inject(Router);

  if (router.currentNavigation()?.extras.state?.['skipUnsavedChangesGuard']) {
    return true;
  }

  if (typeof component?.cleanup !== 'function') {
    return true;
  }

  const transitionInfo: StateTransitionInfo = {
    leavingState: currentState.url,
    goingToState: nextState?.url || '',
    goingToStateParams: {}
  };

  return component.cleanup('stateChange', transitionInfo);
};
