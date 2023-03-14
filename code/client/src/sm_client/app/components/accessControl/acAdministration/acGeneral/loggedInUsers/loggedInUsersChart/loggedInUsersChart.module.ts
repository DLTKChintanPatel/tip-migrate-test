import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { DxChartModule, DxRadioGroupModule, DxTemplateModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceFormViewModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoggedInUsersChart } from "./loggedInUsersChart.component";
import { LoggedInUsersChartState } from "./loggedInUsersChart.state";

@NgModule({
    imports: [
        FormsModule,
        BrowserModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        DxRadioGroupModule,
        DxTemplateModule,
        DxChartModule,
        
        UIRouterModule.forChild({
          states:[
            LoggedInUsersChartState
          ]
        })
      ],
      declarations: [LoggedInUsersChart]
    
})

class LoggedInUsersChartModule { }
export { LoggedInUsersChartModule }