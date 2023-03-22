import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TcList } from "./tcList.component";
import { TcListState } from "./tcList.state";



@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
    AssetNumberFindFormModule,
    PartNumberFindFormModule,

    UIRouterModule.forChild({
        states: [
            TcListState 
        ]
      }),
  ],
  declarations: [ TcList ],
  entryComponents: []
})
export class TcListModule { }

