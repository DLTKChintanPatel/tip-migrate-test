import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { RiPriorityByPoLineNumberModule } from "./riPriorityByPoLineNumber/riPriorityByPoLineNumber.module";
// import { RiPriorityByInspectionModule } from './riProcess.component';

@NgModule({
  imports: [
    BrowserModule,
    RiPriorityByPoLineNumberModule,
    // RiPriorityByInspectionModule
  ],
  
})
class RiProcessModule { }

export { RiProcessModule };