import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { factoryToDispositionRelationQueryState } from './factoryToDispositionRelationQuery.state';
import { FactoryToDispositionRelationQuery } from './factoryToDispositionRelationQuery.component';
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { FactoryFindFormModule } from "../../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    FactoryFindFormModule,
    UIRouterModule.forChild({
      states: [
        factoryToDispositionRelationQueryState
      ]
    }),
  ],
  declarations: [ FactoryToDispositionRelationQuery ]
})
class FactoryToDispositionRelationQueryModule { }

export { FactoryToDispositionRelationQueryModule };
