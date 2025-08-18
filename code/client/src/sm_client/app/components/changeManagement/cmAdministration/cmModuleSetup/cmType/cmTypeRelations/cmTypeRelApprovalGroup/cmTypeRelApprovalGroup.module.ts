import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxTextBoxModule } from "devextreme-angular";
import { CmTypeRelApprovalGroupComponent } from './cmTypeRelApprovalGroup.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeRelApprovalGroupState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    ReassigneeFindFormModule,
    LocationFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ CmTypeRelApprovalGroupComponent ],
  
})
class CmTypeRelApprovalGroupModule { }

export { CmTypeRelApprovalGroupModule };
