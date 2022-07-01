import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

 import { AmPassFailCodeQueryModule } from './amPassFailCodeQuery/amPassFailCodeQuery.module';
 import { AmPassFailCodeListModule } from './amPassFailCodeList/amPassFailCodeList.module';
import { AmPassFailCodeFormViewModule } from './amPassFailCodeFormView/amPassFailCodeFormView.module';
import { AmPassFailCode }  from './amPassFailCode.component';
import { amPassFailCodeState } from './amPassFailCode.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module"; 
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        amPassFailCodeState
      ]
    }),
    AmPassFailCodeQueryModule,
    AmPassFailCodeListModule,
    AmPassFailCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
   ],
  declarations: [ AmPassFailCode ],
  entryComponents: []
})
class AmPassFailCodeModule { }

export { AmPassFailCodeModule };
