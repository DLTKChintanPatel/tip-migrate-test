import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { StandardTextQueryModule } from './standardTextQuery/standardTextQuery.module';
import { StandardTextListModule } from './standardTextList/standardTextList.module';
import { StandardTextFormViewModule } from './standardTextFormView/standardTextFormView.module';
import { StandardText }  from './standardText.component';
import { standardTextState } from './standardText.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        standardTextState
      ]
    }),
    StandardTextQueryModule,
    StandardTextListModule,
    StandardTextFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ StandardText ],
  entryComponents: []
})
class StandardTextModule { }

export { StandardTextModule };
