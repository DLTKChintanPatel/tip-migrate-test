import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {CustomerMasterListState} from "./customerMasterList.state";
import {CustomerMasterList} from "./customerMasterList.component";
import {GenericCodeMaintenanceListModule} from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GenericCodeMaintenanceListModule,
    ],
    declarations: [CustomerMasterList]
})
class CustomerMasterListModule {
}

export {CustomerMasterListModule};