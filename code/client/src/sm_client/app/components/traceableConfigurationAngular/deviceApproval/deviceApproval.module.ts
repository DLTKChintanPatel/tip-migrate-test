import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { DeviceApproval } from "./deviceApproval.component";
import { DeviceApprovalState } from "./deviceApproval.state";




@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
  
    UIRouterModule.forChild({
        states: [
            DeviceApprovalState 
        ]
      }),
  ],
  declarations: [ DeviceApproval ],
  entryComponents: []
})
export class DeviceApprovalModule { }

