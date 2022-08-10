import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { chLetterTypeState } from './chLetterType.state';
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
        UIRouterModule.forChild({
            states: [
                chLetterTypeState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
        ChLetterTypeClosingModule,
        ChLetterTypeGeneralModule,
        ChLetterTypeIntroductionModule,
        ChLetterTypeListModule
    ],
    declarations: [ ChLetterType ]
})

export class ChLetterTypeModule {};