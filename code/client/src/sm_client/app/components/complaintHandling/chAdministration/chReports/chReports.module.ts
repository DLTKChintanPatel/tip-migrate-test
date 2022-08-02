import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { ChLetterModule } from "./chLetter/chLetter.module";
import { ChReports } from "./chReports.component";
import { chReportsState } from "./chReports.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    ChLetterModule,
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