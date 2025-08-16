import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { RskTypeRelApprovalGroup } from './rskTypeRelApprovalGroup.component';
import { rskTypeRelApprovalGroupState } from './rskTypeRelApprovalGroup.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';
import { ReassigneeFindFormModule } from "../../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [ rskTypeRelApprovalGroupState ]
    }),
  ],
  declarations: [ RskTypeRelApprovalGroup ],
  
})
class RskTypeRelApprovalGroupModule {}

export { RskTypeRelApprovalGroupModule };
