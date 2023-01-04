import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { changeDispositionFormViewState } from './changeDispositionFormView.state';
import { ChangeDispositionFormView } from './changeDispositionFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxCheckBoxModule,
    UIRouterModule.forChild({
      states: [
        changeDispositionFormViewState
      ]
    }),
  ],
  declarations: [ChangeDispositionFormView]
})
class ChangeDispositionFormViewModule { }

export { ChangeDispositionFormViewModule };
