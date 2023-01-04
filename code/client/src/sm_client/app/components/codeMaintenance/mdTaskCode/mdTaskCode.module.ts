import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { MdTaskCodeQueryModule } from './mdTaskCodeQuery/mdTaskCodeQuery.module';
import { MdTaskCodeListModule } from './mdTaskCodeList/mdTaskCodeList.module';
import { MdTaskCodeFormViewModule } from './mdTaskCodeFormView/mdTaskCodeFormView.module';
import { MdTaskCode }  from './mdTaskCode.component';
import { mdTaskCodeState } from './mdTaskCode.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        mdTaskCodeState
      ]
    }),
    MdTaskCodeQueryModule,
    MdTaskCodeListModule,
    MdTaskCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    TipAttachmentBarModule,
  ],
  declarations: [ MdTaskCode ],
  entryComponents: []
})
class MdTaskCodeModule { }

export { MdTaskCodeModule };
