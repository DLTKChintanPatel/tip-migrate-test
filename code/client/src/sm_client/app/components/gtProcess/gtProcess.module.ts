import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GtProcessQueryModule } from './gtProcessQuery/gtProcessQuery.module';
import { GtProcessListModule } from './gtProcessList/gtProcessList.module';
import { GtProcessFormViewModule } from './gtProcessFormView/gtProcessFormView.module';
import { GtProcess }  from './gtProcess.component';
import { gtProcessState } from './gtProcess.state';
import { FormsModule } from "@angular/forms";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipEmailReportModule,
    UIRouterModule.forChild({
      states: [
        gtProcessState
      ]
    }),
    GtProcessQueryModule,
    GtProcessListModule,
    GtProcessFormViewModule,
  ],
  declarations: [ GtProcess ],
  entryComponents: []
})
class GtProcessModule { }

export { GtProcessModule };
