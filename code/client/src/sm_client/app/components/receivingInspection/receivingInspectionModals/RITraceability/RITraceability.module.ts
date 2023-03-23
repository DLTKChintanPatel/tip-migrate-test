import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ManufacturerFindFormModule } from "../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
//import {RITraceability}// from "../../../receivingInspection/receivingInspectionModals/RITraceability/RITraceability";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RITraceability } from "./RITraceability.component";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule, 
    ManufacturerFindFormModule
],
  declarations: [RITraceability],
  entryComponents: [],
  exports:[RITraceability]
})
export class RITraceabilityModule { }


