import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelApprovalGroupComponent } from './ChTypeRelApprovalGroup.component';
import { chTypeRelApprovalGroupState } from './ChTypeRelApprovalGroup.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ReassigneeFindFormModule } from "../../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chTypeRelApprovalGroupState
      ]
    }),
    ReassigneeFindFormModule,
  ],
  declarations: [ChTypeRelApprovalGroupComponent],
  
})
class ChTypeRelApprovalGroupModule { }

export { ChTypeRelApprovalGroupModule };
