import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { riMasterRelationListState } from './riMasterRelationList.state';
import { RiMasterRelationList } from './riMasterRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    DxCheckBoxModule,
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        riMasterRelationListState
      ]
    }),
  ],
  declarations: [RiMasterRelationList]
})
class RiMasterRelationListModule { }

export { RiMasterRelationListModule };
