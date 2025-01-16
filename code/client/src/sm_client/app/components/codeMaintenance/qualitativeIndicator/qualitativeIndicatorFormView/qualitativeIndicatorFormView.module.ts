import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { qualitativeIndicatorFormViewState } from './qualitativeIndicatorFormView.state';
import { QualitativeIndicatorFormView } from './qualitativeIndicatorFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        qualitativeIndicatorFormViewState
      ]
    }),
  ],
  declarations: [QualitativeIndicatorFormView]
})
class QualitativeIndicatorFormViewModule { }

export { QualitativeIndicatorFormViewModule };
