import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { sourceCodeFormViewState } from './sourceCodeFormView.state';
import { SourceCodeFormView } from './sourceCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        sourceCodeFormViewState
      ]
    }),
  ],
  declarations: [SourceCodeFormView]
})
class SourceCodeFormViewModule { }

export { SourceCodeFormViewModule };
