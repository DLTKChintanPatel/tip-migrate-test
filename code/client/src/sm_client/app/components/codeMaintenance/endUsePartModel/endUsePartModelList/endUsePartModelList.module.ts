import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { EndUsePartModelListState } from './endUsePartModelList.state';
import { EndUsePartModelList } from './endUsePartModelList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        EndUsePartModelListState
      ]
    }),
  ],
  declarations: [EndUsePartModelList]
})
class EndUsePartModelListModule { }

export { EndUsePartModelListModule };