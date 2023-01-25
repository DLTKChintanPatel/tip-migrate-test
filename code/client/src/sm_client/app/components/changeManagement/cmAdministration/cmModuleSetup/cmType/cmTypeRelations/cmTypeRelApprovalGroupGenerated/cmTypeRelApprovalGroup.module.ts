import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { CmTypeRelApprovalGroupComponent } from './cmTypeRelApprovalGroup.component';
import { cmTypeRelApprovalGroupState } from './cmTypeRelApprovalGroup.state';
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
    UIRouterModule.forChild({
      states: [
        cmTypeRelApprovalGroupState
      ]
    }),
  ],
  declarations: [ CmTypeRelApprovalGroupComponent ],
  entryComponents: []
})
class CmTypeRelApprovalGroupModule { }

export { CmTypeRelApprovalGroupModule };
