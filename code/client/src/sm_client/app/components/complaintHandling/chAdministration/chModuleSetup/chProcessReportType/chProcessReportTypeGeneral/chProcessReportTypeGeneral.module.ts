import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { chProcessReportTypeGeneralState } from './chProcessReportTypeGeneral.state';
import {ChProcessReportTypeGeneral} from "./chProcessReportTypeGeneral.component";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chProcessReportTypeGeneralState
      ]
    }),
  ],
  declarations: [ChProcessReportTypeGeneral]
})
class ChProcessReportTypeGeneralModule { }

export { ChProcessReportTypeGeneralModule };
