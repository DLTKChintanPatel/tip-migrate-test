import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { snProcessReportTypeGeneralState } from './snProcessReportTypeGeneral.state';
import {SnProcessReportTypeGeneral} from "./snProcessReportTypeGeneral.component";
import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        snProcessReportTypeGeneralState
      ]
    }),
  ],
  declarations: [SnProcessReportTypeGeneral]
})
class SnProcessReportTypeGeneralModule { }

export { SnProcessReportTypeGeneralModule };
