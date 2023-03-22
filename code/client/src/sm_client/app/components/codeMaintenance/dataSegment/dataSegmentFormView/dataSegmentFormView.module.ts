import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dataSegmentFormViewState } from './dataSegmentFormView.state';
import { DataSegmentFormView } from './dataSegmentFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        dataSegmentFormViewState
      ]
    }),
  ],
  declarations: [DataSegmentFormView]
})
class DataSegmentFormViewModule { }

export { DataSegmentFormViewModule };
