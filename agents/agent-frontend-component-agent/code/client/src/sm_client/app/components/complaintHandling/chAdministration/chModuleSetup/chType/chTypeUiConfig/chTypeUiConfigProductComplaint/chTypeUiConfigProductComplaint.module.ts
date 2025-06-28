import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { chTypeUiConfigProductComplaintState } from "./chTypeUiConfigProductComplaint.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        chTypeUiConfigProductComplaintState
      ]
    }),
  ],
})
class ChTypeUiConfigProductComplaintModule { }

export { ChTypeUiConfigProductComplaintModule };
