import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { sampleMethodFormViewState } from './sampleMethodFormView.state';
import { SampleMethodFormView } from './sampleMethodFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    DxCheckBoxModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        sampleMethodFormViewState
      ]
    }),
  ],
  declarations: [SampleMethodFormView]
})
class SampleMethodFormViewModule { }

export { SampleMethodFormViewModule };
