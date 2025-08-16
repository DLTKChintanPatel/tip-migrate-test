import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { CmTypeRelApprovalGroupComponent } from './cmTypeRelApprovalGroup.component';
import { cmTypeRelApprovalGroupState } from './cmTypeRelApprovalGroup.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';
import { ReassigneeFindFormModule } from "../../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { LocationFindFormModule } from "../../../../../../common/findFormAngular/locationFindForm/locationFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    ReassigneeFindFormModule,
    LocationFindFormModule,
    UIRouterModule.forChild({
      states: [ cmTypeRelApprovalGroupState ],
    }),
  ],
  declarations: [ CmTypeRelApprovalGroupComponent ],
  
})
class CmTypeRelApprovalGroupModule { }

export { CmTypeRelApprovalGroupModule };
