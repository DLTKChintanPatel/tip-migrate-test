import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxChartModule, DxRadioGroupModule, DxTemplateModule } from "devextreme-angular";
import { GenericCodeMaintenanceFormViewModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoggedInUsersChartComponent } from "./loggedInUsersChart.component";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        DxRadioGroupModule,
        DxTemplateModule,
        DxChartModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        LoggedInUsersChartComponent
    ],
})

class LoggedInUsersChartModule { }
export { LoggedInUsersChartModule }