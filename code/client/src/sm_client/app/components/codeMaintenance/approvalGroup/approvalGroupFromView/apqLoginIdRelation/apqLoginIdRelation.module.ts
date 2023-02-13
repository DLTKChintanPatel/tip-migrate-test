import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule, DxTextBoxModule } from "devextreme-angular";

import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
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
  entryComponents: []
})
class ApqLoginIdRelationModule { }

export { ApqLoginIdRelationModule };
