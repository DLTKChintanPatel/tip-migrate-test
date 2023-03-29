import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { snParamsHistListState } from "./snParamsHistList.state";
import { SnParamsHistList } from "./snParamsHistList.component";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      UIRouterModule.forChild({
        states: [
            snParamsHistListState
        ]
      })
    ],
    declarations: [ SnParamsHistList ],
  })
  class SnParamsHistListModule { }
  
  export { SnParamsHistListModule };