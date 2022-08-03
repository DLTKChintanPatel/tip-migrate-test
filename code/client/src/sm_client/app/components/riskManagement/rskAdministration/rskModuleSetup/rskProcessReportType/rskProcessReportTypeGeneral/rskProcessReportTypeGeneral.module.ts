import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { rskProcessReportTypeGeneralState } from './rskProcessReportTypeGeneral.state';
import {RskProcessReportTypeGeneral} from "./rskProcessReportTypeGeneral.component";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        rskProcessReportTypeGeneralState
      ]
    }),
  ],
  declarations: [RskProcessReportTypeGeneral]
})
class RskProcessReportTypeGeneralModule { }

export { RskProcessReportTypeGeneralModule };
