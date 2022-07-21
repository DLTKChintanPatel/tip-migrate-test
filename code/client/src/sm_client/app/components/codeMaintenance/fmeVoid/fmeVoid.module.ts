import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { FmeVoidQueryModule } from './fmeVoidQuery/fmeVoidQuery.module';
import { FmeVoidListModule } from './fmeVoidList/fmeVoidList.module';
import { FmeVoidFormViewModule } from './fmeVoidFormView/fmeVoidFormView.module';
import { FmeVoid }  from './fmeVoid.component';
import { fmeVoidState } from './fmeVoid.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        fmeVoidState
      ]
    }),
    FmeVoidQueryModule,
    FmeVoidListModule,
    FmeVoidFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FmeVoid ],
  entryComponents: []
})
class FmeVoidModule { }

export { FmeVoidModule };
