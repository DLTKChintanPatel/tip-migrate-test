import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { EndUsePartModelLoginIdRelationState } from './endUsePartModelLoginIdRelation.state';
import { EndUsePartModelLoginIdRelation } from './endUsePartModelLoginIdRelation.component';
import { DevExtremeModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    FormsModule,
    GridModule,
    TipAttributeDirectivesModule,
    CommonModule,
    DevExtremeModule,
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