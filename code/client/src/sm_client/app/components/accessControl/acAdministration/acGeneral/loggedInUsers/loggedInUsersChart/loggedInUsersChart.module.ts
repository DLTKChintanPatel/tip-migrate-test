import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { UIRouterModule } from "@uirouter/angular";
import { DxChartModule, DxRadioGroupModule, DxTemplateModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoggedInUsersChartComponent } from "./loggedInUsersChart.component";

import { loggedInUsersChartState } from "./loggedInUsersChart.state";

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        DxRadioGroupModule,
        DxTemplateModule,
        DxChartModule,     
        UIRouterModule.forChild({
          states:[
            loggedInUsersChartState
          ]
        })
      ],
      declarations: [LoggedInUsersChartComponent]  
})

class LoggedInUsersChartModule { }
export { LoggedInUsersChartModule }