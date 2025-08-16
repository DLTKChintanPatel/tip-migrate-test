import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule, DxTextBoxModule } from "devextreme-angular";

import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { LoginIdFindFormModule } from "../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipInfoDrilldownModule } from "../../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { rskLoginIdRelationState } from "./rskLoginIdRelation.state";
import { RskLoginIdRelationComponent } from "./rskLoginIdRelation.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    DxTextBoxModule,
    LoginIdFindFormModule,
    TipInfoDrilldownModule,
    UIRouterModule.forChild({
      states: [
        rskLoginIdRelationState
      ]
    }),
  ],
  declarations: [RskLoginIdRelationComponent],
  
})
class RskLoginIdRelationModule { }

export { RskLoginIdRelationModule };
