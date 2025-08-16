import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { factoryToDefectRelationQueryState } from './factoryToDefectRelationQuery.state';
import { FactoryToDefectRelationQuery } from './factoryToDefectRelationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { FactoryFindFormModule } from "../../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    FactoryFindFormModule,
    UIRouterModule.forChild({
      states: [
        factoryToDefectRelationQueryState
      ]
    }),
  ],
  declarations: [FactoryToDefectRelationQuery]
})
class FactoryToDefectRelationQueryModule { }

export { FactoryToDefectRelationQueryModule };
