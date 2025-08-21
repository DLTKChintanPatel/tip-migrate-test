import { NgModule } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
// MIGRATION: State import disabled
// import {CustomerMasterQueryState} from [state file];
import {CustomerMasterQuery} from "./customerMasterQuery.component";
import {CommonModule} from "@angular/common";
import {GenericCodeMaintenanceQueryModule} from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {DxCheckBoxModule} from 'devextreme-angular';
// MIGRATION: UI-Router removed

// MIGRATION: UI-Router import disabled during Angular Router migration
// 
// MIGRATION: UI-Router state disabled during Angular Router migration
// 

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        DxCheckBoxModule],
    declarations: [CustomerMasterQuery],})
class CustomerMasterQueryModule {
}

export {CustomerMasterQueryModule};