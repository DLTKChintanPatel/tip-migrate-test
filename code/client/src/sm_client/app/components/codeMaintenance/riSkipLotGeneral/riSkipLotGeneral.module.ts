import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RiSkipLotGeneralQueryModule } from './riSkipLotGeneralQuery/riSkipLotGeneralQuery.module';
import { RiSkipLotGeneralListModule } from './riSkipLotGeneralList/riSkipLotGeneralList.module';
import { RiSkipLotGeneralFormViewModule } from './riSkipLotGeneralFormView/riSkipLotGeneralFormView.module';
import { RiSkipLotGeneral }  from './riSkipLotGeneral.component';
import { riSkipLotGeneralState } from './riSkipLotGeneral.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riSkipLotGeneralState
      ]
    }),
    RiSkipLotGeneralQueryModule,
    RiSkipLotGeneralListModule,
    RiSkipLotGeneralFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiSkipLotGeneral ],
  entryComponents: []
})
class RiSkipLotGeneralModule { }

export { RiSkipLotGeneralModule };
