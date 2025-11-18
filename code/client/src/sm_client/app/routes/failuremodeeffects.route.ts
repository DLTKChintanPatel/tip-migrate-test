import { Routes } from '@angular/router';

/**
 * Failure Mode Effects Module Routes (Tier 2)
 *
 * This file centralizes the Failure Mode Effects (FME) module routing.
 * The actual screen routes (Tier 3) are colocated with the failureModeEffects component.
 */
export const FailureModeEffectsModuleRoutes: Routes = [
  {
    path: '',
    loadChildren: () => import('../components/failureModeEffects/failureModeEffects.route').then(m => m.FailureModeEffectsRoutes)
  }
];
