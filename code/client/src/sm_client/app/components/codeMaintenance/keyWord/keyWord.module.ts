import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { KeyWordQueryModule } from './keyWordQuery/keyWordQuery.module';
import { KeyWordListModule } from './keyWordList/keyWordList.module';
import { KeyWordFormViewModule } from './keyWordFormView/keyWordFormView.module';
import { KeyWord }  from './keyWord.component';
import { keyWordState } from './keyWord.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        keyWordState
      ]
    }),
    KeyWordQueryModule,
    KeyWordListModule,
    KeyWordFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ KeyWord ],
  entryComponents: []
})
class KeyWordModule { }

export { KeyWordModule };
