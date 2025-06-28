import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {CustomerMasterListState} from "./customerMasterList.state";
import {CustomerMasterList} from "./customerMasterList.component";
import {GenericCodeMaintenanceListModule} from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                CustomerMasterListState
            ]
        }),
        GenericCodeMaintenanceListModule,
    ],
    declarations: [CustomerMasterList]
})
class CustomerMasterListModule {
}

export {CustomerMasterListModule};