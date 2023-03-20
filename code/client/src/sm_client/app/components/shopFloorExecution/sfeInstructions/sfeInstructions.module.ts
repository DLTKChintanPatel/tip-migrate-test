import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SfeInstructionsComponent } from "./sfeInstructions.component";
import { sfeInstructionsState } from "./sfeInstructions.state";

@NgModule({
  imports: [
      CommonModule,
      GridModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
          sfeInstructionsState
        ]
      }),
  ],
  declarations: [
      SfeInstructionsComponent
  ],
  exports: [
      SfeInstructionsComponent
  ]
})
export class SfeInstructionsModule {}