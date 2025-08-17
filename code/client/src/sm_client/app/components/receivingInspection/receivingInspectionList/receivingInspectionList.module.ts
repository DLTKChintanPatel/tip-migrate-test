import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

import { UIRouterModule } from "@uirouter/angular";
import { ReceivingInspectionListState } from "./receivingInspectionList.state";
import { ReceivingInspectionList } from "./receivingInspectionList.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";


@NgModule({
  imports: [FormsModule,
		TipTrimSpaceModule,
    UIRouterModule.forChild({
      states: [
        ReceivingInspectionListState
      ]
    }),
    GridModule,
    ReassigneeFindFormModule,
    QueryBuilderModule,
    DxCheckBoxModule, 
    TipPivotGridModule,
    TipAttributeDirectivesModule
    ],
  
  declarations: [ReceivingInspectionList]
  
})
class ReceivingInspectionListModule { }

export { ReceivingInspectionListModule };
