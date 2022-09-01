import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupApprovalGroup } from './ncTypeSetupApprovalGroup.component';
import { ncTypeSetupApprovalGroupState } from './ncTypeSetupApprovalGroup.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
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
        ncTypeSetupApprovalGroupState
      ]
    }),
    LocationFindFormModule,
    ReassigneeFindFormModule,

  ],
  declarations: [NcTypeSetupApprovalGroup],
  entryComponents: []
})
class NcTypeSetupApprovalGroupModule { }

export { NcTypeSetupApprovalGroupModule };
