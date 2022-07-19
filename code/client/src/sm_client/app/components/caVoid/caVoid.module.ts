import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CaVoidQueryModule } from './caVoidQuery/caVoidQuery.module';
import { CaVoidListModule } from './caVoidList/caVoidList.module';
import { CaVoidFormViewModule } from './caVoidFormView/caVoidFormView.module';
import { CaVoid }  from './caVoid.component';
import { caVoidState } from './caVoid.state';
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        caVoidState
      ]
    }),
    CaVoidQueryModule,
    CaVoidListModule,
    CaVoidFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CaVoid ],
  entryComponents: []
})
class CaVoidModule { }

export { CaVoidModule };
