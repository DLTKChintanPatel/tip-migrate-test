import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { RiSkipLotGeneralQueryModule } from './riSkipLotGeneralQuery/riSkipLotGeneralQuery.module';
import { RiSkipLotGeneralListModule } from './riSkipLotGeneralList/riSkipLotGeneralList.module';
import { RiSkipLotGeneralFormViewModule } from './riSkipLotGeneralFormView/riSkipLotGeneralFormView.module';
import { RiSkipLotGeneral }  from './riSkipLotGeneral.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { riSkipLotGeneralState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiSkipLotGeneralQueryModule,
    RiSkipLotGeneralListModule,
    RiSkipLotGeneralFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiSkipLotGeneral ],
  
})
class RiSkipLotGeneralModule { }

export { RiSkipLotGeneralModule };
