import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaTypeRelApprovalGroup } from "./caTypeRelApprovalGroup.component";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { LocationFindFormModule } from './caTypeRelApprovalGroup.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        ReassigneeFindFormModule,
        LocationFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        CaTypeRelApprovalGroup
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class CaTypeRelApprovalGroupModule { }

export { CaTypeRelApprovalGroupModule };
