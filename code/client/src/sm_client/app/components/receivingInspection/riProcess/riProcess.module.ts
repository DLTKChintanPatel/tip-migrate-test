import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { RiPriorityByPoLineNumberModule } from "./riPriorityByPoLineNumber/riPriorityByPoLineNumber.module";


@NgModule({
  imports: [
    BrowserModule,
    RiPriorityByPoLineNumberModule,
  ],
  entryComponents: []
})
class RiProcessModule { }

export { RiProcessModule };