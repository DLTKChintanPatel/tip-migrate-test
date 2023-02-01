import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { DmTypeApprovalGroup } from './dmTypeApprovalGroup.component';
import { dmTypeApprovalGroupState } from './dmTypeApprovalGroup.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [
        dmTypeApprovalGroupState
      ]
    }),
  ],
  declarations: [DmTypeApprovalGroup],
  entryComponents: []
})
class DmTypeApprovalGroupModule { }

export { DmTypeApprovalGroupModule };
