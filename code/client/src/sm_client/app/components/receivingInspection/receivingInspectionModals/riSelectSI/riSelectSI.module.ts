import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiSelectSI } from "./riSelectSI.component";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule
],
  declarations: [RiSelectSI],
  entryComponents: [],
  exports:[RiSelectSI]
})
export class RiSelectSIModule { }


