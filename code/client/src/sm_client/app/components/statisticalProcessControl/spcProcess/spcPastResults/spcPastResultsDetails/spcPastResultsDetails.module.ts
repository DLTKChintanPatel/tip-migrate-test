// LINT_TAG 595E7D36CC83A32F0DB955AC5D2DF5BA98223B5B66AC1E46767B50DC4320005F
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { spcPastResultsDetailsState } from "./spcPastResultsDetails.state";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../common/findFormAngular/genericFindForm/findForm.module";
import { DxChartModule } from "devextreme-angular";
import { SpcPastResultsDetailsComponent } from "./spcPastResultsDetails.component";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      BrowserModule,
      DxChartModule,
      UIRouterModule.forChild({
        states: [
            spcPastResultsDetailsState
        ]
      }),
    ],
    declarations: [SpcPastResultsDetailsComponent]
  })

class SpcPastResultsDetailsModule { }

export { SpcPastResultsDetailsModule };

