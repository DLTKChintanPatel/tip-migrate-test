import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelReportTypeState } from "./caTypeRelReportType.state";
import { CaTypeRelReportType } from "./caTypeRelReportType.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelReportTypeState
      ]
    }),
  ],
  declarations: [ CaTypeRelReportType ],
  entryComponents: []
})
class CaTypeRelReportTypeModule { }

export { CaTypeRelReportTypeModule };
