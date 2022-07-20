import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CmVoidQueryModule } from './cmVoidQuery/cmVoidQuery.module';
import { CmVoidListModule } from './cmVoidList/cmVoidList.module';
import { CmVoidFormViewModule } from './cmVoidFormView/cmVoidFormView.module';
import { CmVoid }  from './cmVoid.component';
import { cmVoidState } from './cmVoid.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        cmVoidState
      ]
    }),
    CmVoidQueryModule,
    CmVoidListModule,
    CmVoidFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CmVoid ],
  entryComponents: []
})
class CmVoidModule { }

export { CmVoidModule };
