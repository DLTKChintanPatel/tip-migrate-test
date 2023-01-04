import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { dmVoidDocumentListState } from './dmVoidDocumentList.state';
import { DmVoidDocumentList } from './dmVoidDocumentList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        dmVoidDocumentListState
      ]
    }),
  ],
  declarations: [DmVoidDocumentList]
})
class DmVoidDocumentListModule { }

export { DmVoidDocumentListModule };
