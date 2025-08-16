import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule, DxTextBoxModule } from "devextreme-angular";

import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { LoginIdFindFormModule } from "../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipInfoDrilldownModule } from "../../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { sfeLoginIdRelationState } from "./sfeLoginIdRelation.state";
import { SfeLoginIdRelationComponent } from "./sfeLoginIdRelation.component";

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
        sfeLoginIdRelationState
      ]
    }),
  ],
  declarations: [SfeLoginIdRelationComponent],
  
})
class SfeLoginIdRelationModule { }

export { SfeLoginIdRelationModule };
