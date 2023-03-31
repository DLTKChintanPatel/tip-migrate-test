// LINT_TAG 78C2E21058A1C2D119FBCA6300FFDDE92DCC3D0492E4D3E278F1AE69CBD71685
'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SpcPastResultsComponent } from "./spcPastResults.component";
import { spcPastResultsState } from "./spcPastResults.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { SpcPastResultsListModule } from "./spcPastResultsList/spcPastResultsList.module";
import { SpcPastResultsQueryModule } from "./spcPastResultsQuery/spcPastResultsQuery.module";
import { SpcPastResultsDetailsModule } from "./spcPastResultsDetails/spcPastResultsDetails.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      SpcPastResultsQueryModule,
      SpcPastResultsListModule,
      SpcPastResultsDetailsModule,
      UIRouterModule.forChild({
        states: [
            spcPastResultsState
        ]
      }),
    ],
    declarations: [SpcPastResultsComponent]
  })

class SpcPastResultsModule { }

export { SpcPastResultsModule };
