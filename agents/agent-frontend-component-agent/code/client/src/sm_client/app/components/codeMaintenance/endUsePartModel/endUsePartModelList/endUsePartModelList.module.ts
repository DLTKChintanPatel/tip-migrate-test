import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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