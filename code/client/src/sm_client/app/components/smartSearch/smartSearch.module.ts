import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from '@uirouter/angular';

import { SmartSearchComponent } from './smartSearch.component';
import { SmartSearchService } from './smartSearch.service';
import { SmartSearchDomain } from './smartSearch.domain';
import { smartSearchState } from './smartSearch.state';

/**
 * SmartSearchModule - Provides natural language search capabilities
 * 
 * This module can be imported into any TIP module that needs smart search functionality.
 * It follows TIP's modular architecture patterns and provides a reusable component
 * that can be used across different modules (NC, IP, DM, etc.).
 * 
 * Usage:
 * 1. Import this module in your feature module
 * 2. Add the tip-smart-search component to your template
 * 3. Handle the searchResult and searchError events
 * 
 * Example:
 * ```html
 * <tip-smart-search 
 *   [lang]="vari[0]" 
 *   [moduleType]="'NC'"
 *   (searchResult)="onSmartSearchResult($event)"
 *   (searchError)="onSmartSearchError($event)">
 * </tip-smart-search>
 * ```
 */
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [smartSearchState]
    })
  ],
  declarations: [
    SmartSearchComponent
  ],
  providers: [
    SmartSearchService,
    SmartSearchDomain
  ],
  exports: [
    SmartSearchComponent
  ]
})
export class SmartSearchModule { 

  /**
   * Static method for importing the module with configuration
   * This follows Angular's pattern for configurable modules
   */
  static forRoot(): any {
    return {
      ngModule: SmartSearchModule,
      providers: [
        SmartSearchService,
        SmartSearchDomain
      ]
    };
  }

  /**
   * Static method for feature modules
   * This allows the module to be imported in multiple places without duplicating providers
   */
  static forFeature(): any {
    return {
      ngModule: SmartSearchModule,
      providers: []
    };
  }
}