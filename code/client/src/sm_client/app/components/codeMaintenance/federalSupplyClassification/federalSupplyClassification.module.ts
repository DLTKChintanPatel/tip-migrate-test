import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { FederalSupplyClassificationQueryModule } from './federalSupplyClassificationQuery/federalSupplyClassificationQuery.module';
import { FederalSupplyClassificationListModule } from './federalSupplyClassificationList/federalSupplyClassificationList.module';
import { FederalSupplyClassificationFormViewModule } from './federalSupplyClassificationFormView/federalSupplyClassificationFormView.module';
import { FederalSupplyClassification }  from './federalSupplyClassification.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { federalSupplyClassificationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        FederalSupplyClassificationQueryModule,FederalSupplyClassificationListModule,
    FederalSupplyClassificationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FederalSupplyClassification ],
  
})
class FederalSupplyClassificationModule { }

export { FederalSupplyClassificationModule };
