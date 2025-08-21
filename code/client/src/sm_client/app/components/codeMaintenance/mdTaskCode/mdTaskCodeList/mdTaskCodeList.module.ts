import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { MdTaskCodeList } from './mdTaskCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { DxRadioGroupModule } from 'devextreme-angular';

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        DxRadioGroupModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        MdTaskCodeList
    ],
})
class MdTaskCodeListModule { }

export { MdTaskCodeListModule };
