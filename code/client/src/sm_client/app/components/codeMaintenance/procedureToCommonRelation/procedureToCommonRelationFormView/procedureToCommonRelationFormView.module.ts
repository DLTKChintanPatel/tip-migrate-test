import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { procedureToCommonRelationFormViewState } from './procedureToCommonRelationFormView.state';
import { ProcedureToCommonRelationFormView } from './procedureToCommonRelationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        procedureToCommonRelationFormViewState
      ]
    }),
  ],
  declarations: [ProcedureToCommonRelationFormView]
})
class ProcedureToCommonRelationFormViewModule { }

export { ProcedureToCommonRelationFormViewModule };
