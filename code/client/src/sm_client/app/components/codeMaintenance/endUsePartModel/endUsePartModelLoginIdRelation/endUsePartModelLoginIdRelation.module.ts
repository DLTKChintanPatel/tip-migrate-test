import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { EndUsePartModelLoginIdRelationState } from './endUsePartModelLoginIdRelation.state';
import { EndUsePartModelLoginIdRelation } from './endUsePartModelLoginIdRelation.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    GridModule,
    TipAttributeDirectivesModule,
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