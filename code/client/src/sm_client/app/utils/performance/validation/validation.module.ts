import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ValidationStateMachineService } from './validation-state-machine.service';

/**
 * Module for input validation with proper race condition handling
 * 
 * This module provides the ValidationStateMachineService which creates
 * validation controllers that manage the complex state management required
 * for proper input validation with race condition prevention between blur
 * and debounced input events.
 */
@NgModule({
  imports: [CommonModule],
  declarations: [],
  exports: []
})
export class ValidationModule {
  /**
   * Call this method in the root module to ensure singleton service instances
   */
  static forRoot(): ModuleWithProviders<ValidationModule> {
    return {
      ngModule: ValidationModule,
      providers: [ValidationStateMachineService]
    };
  }
  
  /**
   * Call this method in feature modules to ensure proper service registration
   */
  static forFeature(): ModuleWithProviders<ValidationModule> {
    return {
      ngModule: ValidationModule,
      providers: []
    };
  }
}