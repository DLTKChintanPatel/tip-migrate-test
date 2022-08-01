import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ChReports } from "./chReports.component";
import { chReportsState } from "./chReports.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        chReportsState,
      ]
    }),
  
  ],
  declarations: [ ChReports],
  entryComponents: []
})
class ChReportsModule { }

export { ChReportsModule };