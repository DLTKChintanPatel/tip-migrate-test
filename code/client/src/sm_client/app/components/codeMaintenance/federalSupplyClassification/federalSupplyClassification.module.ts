import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { FederalSupplyClassificationQueryModule } from './federalSupplyClassificationQuery/federalSupplyClassificationQuery.module';
import { FederalSupplyClassificationListModule } from './federalSupplyClassificationList/federalSupplyClassificationList.module';
import { FederalSupplyClassificationFormViewModule } from './federalSupplyClassificationFormView/federalSupplyClassificationFormView.module';
import { FederalSupplyClassification }  from './federalSupplyClassification.component';
import { federalSupplyClassificationState } from './federalSupplyClassification.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        federalSupplyClassificationState
      ]
    }),
    FederalSupplyClassificationQueryModule,
    FederalSupplyClassificationListModule,
    FederalSupplyClassificationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FederalSupplyClassification ],
  entryComponents: []
})
class FederalSupplyClassificationModule { }

export { FederalSupplyClassificationModule };
