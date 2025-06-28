import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { apqProcessReportTypeGeneralState } from './apqProcessReportTypeGeneral.state';
import {ApqProcessReportTypeGeneral} from "./apqProcessReportTypeGeneral.component";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        apqProcessReportTypeGeneralState
      ]
    }),
  ],
  declarations: [ApqProcessReportTypeGeneral]
})
class ApqProcessReportTypeGeneralModule { }

export { ApqProcessReportTypeGeneralModule };
