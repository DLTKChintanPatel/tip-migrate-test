import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { MdRoutingListComponent } from "./mdRoutingList.component";
import { mdRoutingListState } from "./mdRoutingList.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      UIRouterModule.forChild({
        states: [
            mdRoutingListState
        ]
      }),
    ],
    declarations: [MdRoutingListComponent]
  })

class MdRoutingListModule { }

export { MdRoutingListModule };