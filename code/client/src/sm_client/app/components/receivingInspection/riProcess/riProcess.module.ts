import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { RiPriorityByPoLineNumberModule } from "./riPriorityByPoLineNumber/riPriorityByPoLineNumber.module";
import { RiPriorityByInspectionModule } from "./riPriorityByInspection/riPriorityByInspection.module";


@NgModule({
  imports: [
    BrowserModule,
    RiPriorityByPoLineNumberModule,
    RiPriorityByInspectionModule,
  ],
  entryComponents: []
})
class RiProcessModule { }

export { RiProcessModule };