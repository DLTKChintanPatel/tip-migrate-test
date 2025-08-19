import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { defectToFactoryRelationListState } from ...;
import { DefectToFactoryRelationList } from './defectToFactoryRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [DefectToFactoryRelationList]
})
class DefectToFactoryRelationListModule { }

export { DefectToFactoryRelationListModule };
