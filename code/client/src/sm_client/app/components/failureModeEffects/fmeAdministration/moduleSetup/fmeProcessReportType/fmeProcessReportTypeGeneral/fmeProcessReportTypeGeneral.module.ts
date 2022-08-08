import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeProcessReportTypeGeneralState } from './fmeProcessReportTypeGeneral.state';
import {FmeProcessReportTypeGeneral} from "./fmeProcessReportTypeGeneral.component";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        fmeProcessReportTypeGeneralState
      ]
    }),
  ],
  declarations: [FmeProcessReportTypeGeneral]
})
class FmeProcessReportTypeGeneralModule { }

export { FmeProcessReportTypeGeneralModule };
