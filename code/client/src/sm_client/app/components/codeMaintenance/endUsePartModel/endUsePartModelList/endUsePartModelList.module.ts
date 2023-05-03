import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { EndUsePartModelListState } from './endUsePartModelList.state';
import { EndUsePartModelList } from './endUsePartModelList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    LoginIdFindFormModule,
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