import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcVoidQueryModule } from './ncVoidQuery/ncVoidQuery.module';
import { NcVoidListModule } from './ncVoidList/ncVoidList.module';
import { NcVoidFormViewModule } from './ncVoidFormView/ncVoidFormView.module';
import { NcVoid }  from './ncVoid.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncVoidState } from ...;
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcVoidQueryModule,
    NcVoidListModule,
    NcVoidFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ NcVoid ],
  
})
class NcVoidModule { }

export { NcVoidModule };
