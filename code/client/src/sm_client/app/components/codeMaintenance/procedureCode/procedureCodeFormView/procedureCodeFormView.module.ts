import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { procedureCodeFormViewState } from './procedureCodeFormView.state';
import { ProcedureCodeFormView } from './procedureCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        procedureCodeFormViewState
      ]
    }),
  ],
  declarations: [ProcedureCodeFormView]
})
class ProcedureCodeFormViewModule { }

export { ProcedureCodeFormViewModule };
