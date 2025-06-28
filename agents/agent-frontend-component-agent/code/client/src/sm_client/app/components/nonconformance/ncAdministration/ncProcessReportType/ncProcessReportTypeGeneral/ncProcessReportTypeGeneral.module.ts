import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ncProcessReportTypeGeneralState } from './ncProcessReportTypeGeneral.state';
import {NcProcessReportTypeGeneral} from "./ncProcessReportTypeGeneral.component";
import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncProcessReportTypeGeneralState
      ]
    }),
  ],
  declarations: [NcProcessReportTypeGeneral]
})
class NcProcessReportTypeGeneralModule { }

export { NcProcessReportTypeGeneralModule };
