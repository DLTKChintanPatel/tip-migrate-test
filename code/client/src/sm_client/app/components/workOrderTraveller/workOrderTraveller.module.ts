import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule, DxTemplateModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProjectFindFormModule } from "../common/findFormAngular/projectFindForm/projectFindForm.module";
import { RouteCodeFindFormModule } from "../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { WorkCenterFindFormModule } from "../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { workOrderTraveller } from "./workOrderTraveller.component";
import { workOrderTravellerState } from "./workOrderTraveller.state";

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        ProjectFindFormModule,
        WorkCenterFindFormModule,
        RouteCodeFindFormModule,
        DxTemplateModule,
        UIRouterModule.forChild({
            states: [
                workOrderTravellerState
            ]
        }),
    ],
    declarations: [workOrderTraveller]
})

class WorkOrderTravellerModule {  }

export { WorkOrderTravellerModule };