import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { CaTypeList } from "./caTypeList.component";
import { caTypeListState } from "./caTypeList.state";

@NgModule({
  imports: [
    GridModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeListState
      ]
    }),
  ],
  declarations: [CaTypeList]
})
class CaTypeListModule { }

export { CaTypeListModule };
