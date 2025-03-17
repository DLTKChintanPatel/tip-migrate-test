import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { UIRouterModule } from "@uirouter/angular";
import { ReceivingInspectionListState } from "./receivingInspectionList.state";
import { ReceivingInspectionList } from "./receivingInspectionList.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";


@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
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
    TipAttributeDirectivesModule,
  ],
  
  declarations: [ReceivingInspectionList]
  
})
class ReceivingInspectionListModule { }

export { ReceivingInspectionListModule };
