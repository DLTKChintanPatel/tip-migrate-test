import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { RiskiplotgeneralqueryModule } from './riSkipLotGeneralQuery/riSkipLotGeneralQuery.module';
import { RiSkipLotGeneralListModule } from './riSkipLotGeneralList/riSkipLotGeneralList.module';
import { RiSkipLotGeneralFormViewModule } from './riSkipLotGeneralFormView/riSkipLotGeneralFormView.module';
import { RiSkipLotGeneral }  from './riSkipLotGeneral.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        RiskiplotgeneralqueryModule,
        RiSkipLotGeneralListModule,
        RiSkipLotGeneralFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        RiSkipLotGeneral
    ],
})
class RiSkipLotGeneralModule { }

export { RiSkipLotGeneralModule };
