import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectLocationToDefectRelationQueryState } from './defectLocationToDefectRelationQuery.state';
import { DefectLocationToDefectRelationQuery } from './defectLocationToDefectRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { DefectLocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    DefectLocationFindFormModule,
    UIRouterModule.forChild({
      states: [
        defectLocationToDefectRelationQueryState
      ]
    }),
  ],
  declarations: [DefectLocationToDefectRelationQuery]
})
class DefectLocationToDefectRelationQueryModule { }

export { DefectLocationToDefectRelationQueryModule };
