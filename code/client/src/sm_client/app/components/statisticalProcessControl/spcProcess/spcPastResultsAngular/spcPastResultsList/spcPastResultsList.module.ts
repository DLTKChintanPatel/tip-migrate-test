// LINT_TAG F26D4B5A8AC21EA2CB159FFE29BCCE09B7A1CB1C28F283D6AD5B614874B03F52
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SpcPastResultsListComponent } from "./spcPastResultsList.component";
import { spcPastResultsListState } from "./spcPastResultsList.state";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../common/findFormAngular/genericFindForm/findForm.module";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      UIRouterModule.forChild({
        states: [
            spcPastResultsListState
        ]
      }),
    ],
    declarations: [SpcPastResultsListComponent]
  })

class SpcPastResultsListModule { }

export { SpcPastResultsListModule };
