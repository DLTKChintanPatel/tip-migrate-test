import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { riMasterRelationListState } from ...;
import { RiMasterRelationList } from './riMasterRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    DxCheckBoxModule,
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [RiMasterRelationList]
})
class RiMasterRelationListModule { }

export { RiMasterRelationListModule };
