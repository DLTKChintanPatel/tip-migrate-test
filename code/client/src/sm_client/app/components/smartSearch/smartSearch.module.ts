// LINT_TAG SmartSearchModule_NLS_Implementation
"use strict";

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from '@uirouter/angular';

import { SmartSearchComponent } from './smartSearch.component';
import { SmartSearchService } from './smartSearch.service';
import { smartSearchState } from './smartSearch.state';
import { TipAttributeDirectivesModule } from '../../common/tipAttributeDirectives/tipAttributeDirectives.module';

/**
 * SmartSearchModule - Provides natural language search capabilities
 * following TIP's established module patterns.
 * 
 * This module integrates with TIP's existing architecture and can be imported
 * into any TIP module that needs smart search functionality.
 * 
 * Usage in parent modules:
 * ```typescript
 * imports: [
 *   SmartSearchModule,
 *   // other imports...
 * ]
 * ```
 * 
 * Usage in templates:
 * ```html
 * <tip-smart-search 
 *   [lang]="vari[0]" 
 *   [moduleType]="'NC'"
 *   (searchResult)="onSmartSearchResult($event)"
 *   (searchError)="onSmartSearchError($event)">
 * </tip-smart-search>
 * ```
 * 
 * @author Agent 1 - Project Structure Analyzer
 * @version 1.0.0
 */
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        smartSearchState
      ]
    })
  ],
  declarations: [
    SmartSearchComponent
  ],
  providers: [
    SmartSearchService
  ],
  exports: [
    SmartSearchComponent
  ]
})
export class SmartSearchModule { }