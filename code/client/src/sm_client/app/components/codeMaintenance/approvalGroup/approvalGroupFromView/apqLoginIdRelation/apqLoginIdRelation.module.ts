import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule, DxTextBoxModule } from "devextreme-angular";

import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { LoginIdFindFormModule } from "../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipInfoDrilldownModule } from "../../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { apqLoginIdRelationState } from "./apqLoginIdRelation.state";
import { ApqLoginIdRelationComponent } from "./apqLoginIdRelation.component";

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
        apqLoginIdRelationState
      ]
    }),
  ],
  declarations: [ApqLoginIdRelationComponent],
  
})
class ApqLoginIdRelationModule { }

export { ApqLoginIdRelationModule };
