import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RIInitiation } from "./RIInitiation.component";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule
],
  declarations: [RIInitiation],
  entryComponents: [],
  exports:[RIInitiation]
})
export class RIInitiationModule { }


