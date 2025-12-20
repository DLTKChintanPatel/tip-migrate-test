import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ChLetterTypeComponent } from "./chLetterType.component";
import { ChlettertypeclosingModule } from "./chLetterTypeClosing/chLetterTypeClosing.module";
import { ChlettertypegeneralModule } from "./chLetterTypeGeneral/chLetterTypeGeneral.module";
import { ChlettertypeintroductionModule } from "./chLetterTypeIntroduction/chLetterTypeIntroduction.module";
import { ChlettertypelistModule } from "./chLetterTypeList/chLetterTypeList.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GenericCodeMaintenanceTabsModule,
        ChlettertypeclosingModule,
        ChlettertypegeneralModule,
        ChlettertypeintroductionModule,
        ChlettertypelistModule,
        ChLetterTypeComponent
    ]
})
export class ChLetterTypeModule {}