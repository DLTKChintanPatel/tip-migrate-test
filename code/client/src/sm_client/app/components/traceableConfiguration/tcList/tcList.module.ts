import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipSfeClockModule } from "../../common/tipSfeClockAngular/tipSfeClock.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TcList } from "./tcList.component";
import { TcListState } from "./tcList.state";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";



@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    GridModule,
    AssetNumberFindFormModule,
    PartNumberFindFormModule,
    QueryBuilderModule,
    TipSfeClockModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
        states: [
            TcListState 
        ]
      }),
  ],
  declarations: [ TcList ],
  
})
export class TcListModule { }

