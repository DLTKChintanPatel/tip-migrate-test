import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { cmProcessReportTypeGeneralState } from './cmProcessReportTypeGeneral.state';
import {CmProcessReportTypeGeneral} from "./cmProcessReportTypeGeneral.component";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        cmProcessReportTypeGeneralState
      ]
    }),
  ],
  declarations: [CmProcessReportTypeGeneral]
})
class CmProcessReportTypeGeneralModule { }

export { CmProcessReportTypeGeneralModule };
