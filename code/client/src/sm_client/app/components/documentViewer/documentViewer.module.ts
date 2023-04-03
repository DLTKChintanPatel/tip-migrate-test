import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DocumentViewerQueryModule } from './documentViewerQuery/documentViewerQuery.module';
import { DocumentViewerListModule } from './documentViewerList/documentViewerList.module';
import { DocumentViewer }  from './documentViewer.component';
import { documentViewerState } from './documentViewer.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        documentViewerState
      ]
    }),
    DocumentViewerQueryModule,
    DocumentViewerListModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DocumentViewer ],
  entryComponents: []
})
class DocumentViewerModule { }

export { DocumentViewerModule };
