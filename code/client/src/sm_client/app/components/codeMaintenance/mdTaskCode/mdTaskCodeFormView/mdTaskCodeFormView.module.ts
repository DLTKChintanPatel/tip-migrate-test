import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { mdTaskCodeFormViewState } from './mdTaskCodeFormView.state';
import { MdTaskCodeFormView } from './mdTaskCodeFormView.component';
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
        mdTaskCodeFormViewState
      ]
    }),
  ],
  declarations: [MdTaskCodeFormView]
})
class MdTaskCodeFormViewModule { }

export { MdTaskCodeFormViewModule };
