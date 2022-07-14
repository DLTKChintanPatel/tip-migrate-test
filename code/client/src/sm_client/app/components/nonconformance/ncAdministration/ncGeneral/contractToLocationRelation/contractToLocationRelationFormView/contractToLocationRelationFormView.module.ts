import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { contractToLocationRelationFormViewState } from './contractToLocationRelationFormView.state';
import { ContractToLocationRelationFormView } from './contractToLocationRelationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        contractToLocationRelationFormViewState
      ]
    }),
  ],
  declarations: [ContractToLocationRelationFormView]
})
class ContractToLocationRelationFormViewModule { }

export { ContractToLocationRelationFormViewModule };
