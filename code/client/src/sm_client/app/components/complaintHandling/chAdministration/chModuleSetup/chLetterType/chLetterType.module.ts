import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ChLetterTypeComponent } from "./chLetterType.component";
import { ChLetterTypeClosingModule } from "./chLetterTypeClosing/chLetterTypeClosing.module";
import { ChLetterTypeGeneralModule } from "./chLetterTypeGeneral/chLetterTypeGeneral.module";
import { ChLetterTypeIntroductionModule } from "./chLetterTypeIntroduction/chLetterTypeIntroduction.module";
import { ChLetterTypeListModule } from "./chLetterTypeList/chLetterTypeList.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GenericCodeMaintenanceTabsModule,
        ChLetterTypeClosingModule,
        ChLetterTypeGeneralModule,
        ChLetterTypeIntroductionModule,
        ChLetterTypeListModule
    ],
    declarations: [ ChLetterTypeComponent ]
})
export class ChLetterTypeModule {}