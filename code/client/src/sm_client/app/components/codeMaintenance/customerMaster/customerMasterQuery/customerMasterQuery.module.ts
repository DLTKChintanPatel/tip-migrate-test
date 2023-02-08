import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {CustomerMasterQueryState} from "./customerMasterQuery.state";
import {CustomerMasterQuery} from "./customerMasterQuery.component";
import {CommonModule} from "@angular/common";
import {GenericCodeMaintenanceQueryModule} from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {DxCheckBoxModule} from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                CustomerMasterQueryState
            ]
        }),
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        DxCheckBoxModule,
    ],
    declarations: [CustomerMasterQuery]
})
class CustomerMasterQueryModule {
}

export {CustomerMasterQueryModule};