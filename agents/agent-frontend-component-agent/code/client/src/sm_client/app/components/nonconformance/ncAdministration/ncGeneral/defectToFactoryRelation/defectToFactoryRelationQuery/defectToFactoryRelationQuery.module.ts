import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { defectToFactoryRelationQueryState } from './defectToFactoryRelationQuery.state';
import { DefectToFactoryRelationQuery } from './defectToFactoryRelationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { DefectCodeFindFormModule } from "../../../../../../../app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    DefectCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        defectToFactoryRelationQueryState
      ]
    }),
  ],
  declarations: [DefectToFactoryRelationQuery]
})
class DefectToFactoryRelationQueryModule { }

export { DefectToFactoryRelationQueryModule };
