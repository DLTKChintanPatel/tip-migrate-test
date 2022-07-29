import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { CaReports }  from './caReports.component';
import { caReportsState } from './caReports.state';
import { CaReportsActionPendingModule } from "./caReportsActionPending/caReportsActionPending.module";

@NgModule({
  imports: [
    CommonModule,
    CaReportsActionPendingModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caReportsState
      ]
    })
  ],
  declarations: [ CaReports ],
  entryComponents: []
})
class CaReportsModule { }

export { CaReportsModule };
