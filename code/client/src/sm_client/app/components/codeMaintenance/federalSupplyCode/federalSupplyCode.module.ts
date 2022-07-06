import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FederalSupplyCodeQueryModule } from './federalSupplyCodeQuery/federalSupplyCodeQuery.module';
import { FederalSupplyCodeListModule } from './federalSupplyCodeList/federalSupplyCodeList.module';
import { FederalSupplyCodeFormViewModule } from './federalSupplyCodeFormView/federalSupplyCodeFormView.module';
import { FederalSupplyCode }  from './federalSupplyCode.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { federalSupplyCodeState } from "./federalSupplyCode.state";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        federalSupplyCodeState
      ]
    }),
    FederalSupplyCodeQueryModule,
    FederalSupplyCodeListModule,
    FederalSupplyCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FederalSupplyCode ],
  entryComponents: []
})
class FederalSupplyCodeModule { }

export { FederalSupplyCodeModule };
