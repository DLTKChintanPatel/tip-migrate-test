import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { FmeVoidQueryModule } from './fmeVoidQuery/fmeVoidQuery.module';
import { FmeVoidListModule } from './fmeVoidList/fmeVoidList.module';
import { FmeVoidFormViewModule } from './fmeVoidFormView/fmeVoidFormView.module';
import { FmeVoid }  from './fmeVoid.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeVoidState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    FmeVoidQueryModule,
    FmeVoidListModule,
    FmeVoidFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FmeVoid ],
  
})
class FmeVoidModule { }

export { FmeVoidModule };
