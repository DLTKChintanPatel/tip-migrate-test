import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { documentViewerListState } from './documentViewerList.state';
import { DocumentViewerList } from './documentViewerList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        documentViewerListState
      ]
    }),
  ],
  declarations: [DocumentViewerList]
})
class DocumentViewerListModule { }

export { DocumentViewerListModule };
