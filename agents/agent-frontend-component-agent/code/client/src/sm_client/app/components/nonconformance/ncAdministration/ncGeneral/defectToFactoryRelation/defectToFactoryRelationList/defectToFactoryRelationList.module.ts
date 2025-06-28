import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { defectToFactoryRelationListState } from './defectToFactoryRelationList.state';
import { DefectToFactoryRelationList } from './defectToFactoryRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        defectToFactoryRelationListState
      ]
    }),
  ],
  declarations: [DefectToFactoryRelationList]
})
class DefectToFactoryRelationListModule { }

export { DefectToFactoryRelationListModule };
