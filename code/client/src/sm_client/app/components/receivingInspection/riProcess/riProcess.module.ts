import { NgModule } from "@angular/core";

import { CommonModule } from "@angular/common";
import { RiPriorityByPoLineNumberModule } from "./riPriorityByPoLineNumber/riPriorityByPoLineNumber.module";
// import { RiPriorityByInspectionModule } from './riProcess.component';

@NgModule({
  imports: [
    CommonModule,
    RiPriorityByPoLineNumberModule,
    // RiPriorityByInspectionModule
  ],
  
})
class RiProcessModule { }

export { RiProcessModule };