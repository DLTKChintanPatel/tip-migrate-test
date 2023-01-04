import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RskVoidQueryModule } from './rskVoidQuery/rskVoidQuery.module';
import { RskVoidListModule } from './rskVoidList/rskVoidList.module';
import { RskVoidFormViewModule } from './rskVoidFormView/rskVoidFormView.module';
import { RskVoid }  from './rskVoid.component';
import { rskVoidState } from './rskVoid.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        rskVoidState
      ]
    }),
    RskVoidQueryModule,
    RskVoidListModule,
    RskVoidFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RskVoid ],
  entryComponents: []
})
class RskVoidModule { }

export { RskVoidModule };
