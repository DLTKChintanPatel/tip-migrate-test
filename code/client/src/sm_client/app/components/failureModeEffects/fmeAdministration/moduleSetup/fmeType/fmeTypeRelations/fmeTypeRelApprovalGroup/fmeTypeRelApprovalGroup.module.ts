import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule, DxTextBoxModule } from "devextreme-angular";

import { FmeTypeRelApprovalGroupComponent } from './fmeTypeRelApprovalGroup.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeTypeRelApprovalGroupState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [FmeTypeRelApprovalGroupComponent],
  
})
class FmeTypeRelApprovalGroupModule { }

export { FmeTypeRelApprovalGroupModule };
