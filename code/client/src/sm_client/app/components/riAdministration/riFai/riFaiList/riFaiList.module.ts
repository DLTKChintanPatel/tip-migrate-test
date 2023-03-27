import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiFaiList } from "./riFaiList.component";
import { riFaiListState } from "./riFaiList.state";

@NgModule({
    imports: [
      FormsModule,
      CommonModule,
      GridModule,
      UIRouterModule.forChild({
          states: [
            riFaiListState
          ]
        }),
    ],
    declarations: [ RiFaiList ],
  })
  class RiFaiListModule { }
  
  export { RiFaiListModule };