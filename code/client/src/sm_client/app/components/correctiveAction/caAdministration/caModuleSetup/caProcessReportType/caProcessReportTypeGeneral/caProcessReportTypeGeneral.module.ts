import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caProcessReportTypeGeneralState } from './caProcessReportTypeGeneral.state';
import {CaProcessReportTypeGeneral} from "./caProcessReportTypeGeneral.component";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        caProcessReportTypeGeneralState
      ]
    }),
  ],
  declarations: [CaProcessReportTypeGeneral]
})
class CaProcessReportTypeGeneralModule { }

export { CaProcessReportTypeGeneralModule };
