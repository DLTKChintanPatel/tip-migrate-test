import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxChartModule, DxRadioGroupModule, DxTemplateModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceFormViewModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoggedInUsersChartComponent } from "./loggedInUsersChart.component";

// MIGRATION: State files will be converted to Angular Router routes
// import { loggedInUsersChartState } from ...;

@NgModule({
    imports: [
        FormsModule,
        BrowserModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        DxRadioGroupModule,
        DxTemplateModule,
        DxChartModule,     
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
      declarations: [LoggedInUsersChartComponent]  
})

class LoggedInUsersChartModule { }
export { LoggedInUsersChartModule }