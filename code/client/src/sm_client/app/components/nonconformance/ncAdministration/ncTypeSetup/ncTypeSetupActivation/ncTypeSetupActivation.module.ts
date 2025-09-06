import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { NcTypeSetupActivation }  from './ncTypeSetupActivation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { NctypesetupactivationgeneralModule } from "./ncTypeSetupActivationGeneral/ncTypeSetupActivationGeneral.module";
import { NctypesetupactivationautoassignModule } from "./ncTypeSetupActivationAutoAssign/ncTypeSetupActivationAutoAssign.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NctypesetupactivationgeneralModule,
        NctypesetupactivationautoassignModule,
        NcTypeSetupActivation
    ],
})
class NcTypeSetupActivationModule { }

export { NcTypeSetupActivationModule };
