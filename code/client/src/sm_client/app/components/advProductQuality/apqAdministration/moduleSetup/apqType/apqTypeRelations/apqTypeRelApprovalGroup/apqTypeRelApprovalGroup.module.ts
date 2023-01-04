import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ApqTypeRelApprovalGroup } from './apqTypeRelApprovalGroup.component';
import { apqTypeRelApprovalGroupState } from './apqTypeRelApprovalGroup.state';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    ReassigneeFindFormModule,
    LocationFindFormModule,
    UIRouterModule.forChild({
      states: [
        apqTypeRelApprovalGroupState
      ]
    }),
  ],
  declarations: [ApqTypeRelApprovalGroup],
  entryComponents: []
})
class ApqTypeRelApprovalGroupModule { }

export { ApqTypeRelApprovalGroupModule };
