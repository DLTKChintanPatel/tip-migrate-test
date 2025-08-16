import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";


import { RiPriorityByPoLineNumberModule } from "./riPriorityByPoLineNumber/riPriorityByPoLineNumber.module";
import { RiPriorityByInspectionModule } from "./riPriorityByInspection/riPriorityByInspection.module";


@NgModule({
  imports: [RiPriorityByPoLineNumberModule,
    RiPriorityByInspectionModule
    ],
  
})
class RiProcessModule { }

export { RiProcessModule };