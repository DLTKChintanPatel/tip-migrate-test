import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { NcVoidQueryModule } from './ncVoidQuery/ncVoidQuery.module';
import { NcVoidListModule } from './ncVoidList/ncVoidList.module';
import { NcVoidFormViewModule } from './ncVoidFormView/ncVoidFormView.module';
import { NcVoid }  from './ncVoid.component';
import { ncVoidState } from './ncVoid.state';
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncVoidState
      ]
    }),
    NcVoidQueryModule,
    NcVoidListModule,
    NcVoidFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ NcVoid ],
  entryComponents: []
})
class NcVoidModule { }

export { NcVoidModule };
