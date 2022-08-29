import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeRelApprovalGroupState } from "./caTypeRelApprovalGroup.state";
import { CaTypeRelApprovalGroup } from "./caTypeRelApprovalGroup.component";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "../../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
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
        caTypeRelApprovalGroupState
      ]
    }),
  ],
  declarations: [ CaTypeRelApprovalGroup ],
  entryComponents: []
})
class CaTypeRelApprovalGroupModule { }

export { CaTypeRelApprovalGroupModule };
