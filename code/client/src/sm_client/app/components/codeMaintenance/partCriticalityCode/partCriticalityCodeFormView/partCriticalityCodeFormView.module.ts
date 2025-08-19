import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from "@uirouter/angular";

import { PartCriticalityCodeFormView } from './partCriticalityCodeFormView.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { partCriticalityCodeFormViewState } from ...;
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [PartCriticalityCodeFormView],
})

class PartCriticalityCodeFormViewModule { }

export { PartCriticalityCodeFormViewModule };