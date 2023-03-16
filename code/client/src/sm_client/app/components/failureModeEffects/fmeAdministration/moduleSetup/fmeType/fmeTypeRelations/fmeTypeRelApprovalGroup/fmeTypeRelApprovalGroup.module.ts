import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule, DxTextBoxModule } from "devextreme-angular";

import { FmeTypeRelApprovalGroupComponent } from './fmeTypeRelApprovalGroup.component';
import { fmeTypeRelApprovalGroupState } from './fmeTypeRelApprovalGroup.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    DxTextBoxModule,
    GridModule,
    ReassigneeFindFormModule,
    LocationFindFormModule,
    UIRouterModule.forChild({
      states: [
        fmeTypeRelApprovalGroupState
      ]
    }),
  ],
  declarations: [FmeTypeRelApprovalGroupComponent],
  entryComponents: []
})
class FmeTypeRelApprovalGroupModule { }

export { FmeTypeRelApprovalGroupModule };
