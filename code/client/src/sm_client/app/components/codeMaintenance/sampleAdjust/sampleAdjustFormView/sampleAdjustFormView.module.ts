import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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
