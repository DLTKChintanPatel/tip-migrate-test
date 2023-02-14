import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelApprovalGroupComponent } from './ChTypeRelApprovalGroup.component';
import { chTypeRelApprovalGroupState } from './ChTypeRelApprovalGroup.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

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
  entryComponents: []
})
class ChTypeRelApprovalGroupModule { }

export { ChTypeRelApprovalGroupModule };
