import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { EndUsePartModelLoginIdRelationState } from './endUsePartModelLoginIdRelation.state';
import { EndUsePartModelLoginIdRelation } from './endUsePartModelLoginIdRelation.component';
import { DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    FormsModule,
    GridModule,
    TipAttributeDirectivesModule,
    CommonModule,
    DxTextBoxModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        EndUsePartModelLoginIdRelationState
      ]
    }),
  ],
  declarations: [EndUsePartModelLoginIdRelation]
})
class EndUsePartModelLoginIdRelationModule { }

export { EndUsePartModelLoginIdRelationModule };