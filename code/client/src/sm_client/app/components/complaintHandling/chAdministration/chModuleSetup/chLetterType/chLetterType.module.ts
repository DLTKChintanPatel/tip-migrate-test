import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { chLetterTypeState } from ...;
import { ChLetterType } from "./chLetterType.component";
import { ChLetterTypeClosingModule } from "./chLetterTypeClosing/chLetterTypeClosing.module";
import { ChLetterTypeGeneralModule } from "./chLetterTypeGeneral/chLetterTypeGeneral.module";
import { ChLetterTypeIntroductionModule } from "./chLetterTypeIntroduction/chLetterTypeIntroduction.module";
import { ChLetterTypeListModule } from "./chLetterTypeList/chLetterTypeList.module";
import { FormsModule } from "@angular/forms";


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
    declarations: [ ChLetterType ]
})

export class ChLetterTypeModule {};