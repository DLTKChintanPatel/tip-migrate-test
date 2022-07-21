import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { factoryToOperationRelationOperationCodeState } from './factoryToOperationRelationOperationCode.state';
import { FactoryToOperationRelationOperationCode } from './factoryToOperationRelationOperationCode.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        factoryToOperationRelationOperationCodeState
      ]
    }),
  ],
  declarations: [FactoryToOperationRelationOperationCode]
})
class FactoryToOperationRelationOperationCodeModule { }

export { FactoryToOperationRelationOperationCodeModule };
