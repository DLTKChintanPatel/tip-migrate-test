import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DmVoidDocumentQueryModule } from './dmVoidDocumentQuery/dmVoidDocumentQuery.module';
import { DmVoidDocumentListModule } from './dmVoidDocumentList/dmVoidDocumentList.module';
import { DmVoidDocumentFormViewModule } from './dmVoidDocumentFormView/dmVoidDocumentFormView.module';
import { DmVoidDocument }  from './dmVoidDocument.component';
import { dmVoidDocumentState } from './dmVoidDocument.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        dmVoidDocumentState
      ]
    }),
    DmVoidDocumentQueryModule,
    DmVoidDocumentListModule,
    DmVoidDocumentFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DmVoidDocument ],
  entryComponents: []
})
class DmVoidDocumentModule { }

export { DmVoidDocumentModule };
