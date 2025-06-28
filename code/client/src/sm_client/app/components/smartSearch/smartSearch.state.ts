// LINT_TAG SmartSearchState_NLS_Implementation
"use strict";

import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmartSearchComponent } from './smartSearch.component';

/**
 * UI-Router state configuration for Smart Search component
 * Following TIP's established state configuration patterns
 * 
 * @author Agent 1 - Project Structure Analyzer
 * @version 1.0.0
 */
export const smartSearchState: Ng2StateDeclaration = {
    name: 'app.smartSearch',
    url: '/smartSearch',
    component: SmartSearchComponent,
};