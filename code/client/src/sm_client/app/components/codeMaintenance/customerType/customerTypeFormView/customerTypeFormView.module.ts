import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
import { CustomerTypeFormView } from './customerTypeFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';

import { DxCheckBoxModule } from 'devextreme-angular';
// MIGRATION: UI-Router disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),  // Modal component - no routing needed
        CustomerTypeFormView
    ],
})

export class CustomerTypeFormViewModule {};