import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { sampleAdjustFormViewState } from './sampleAdjustFormView.state';
import { SampleAdjustFormView } from './sampleAdjustFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import {BrowserModule} from "@angular/platform-browser";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
      BrowserModule,
    UIRouterModule.forChild({
      states: [
        sampleAdjustFormViewState
      ]
    }),
  ],
  declarations: [SampleAdjustFormView]
})
class SampleAdjustFormViewModule { }

export { SampleAdjustFormViewModule };
