import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { factoryToDefectRelationQueryState } from './factoryToDefectRelationQuery.state';
import { FactoryToDefectRelationQuery } from './factoryToDefectRelationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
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
