// LINT_TAG 12E89B73F11B86D8092A80C93BEC4A4A42C98F94E52B82DC2FAC8C838790B3C8

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { FindFormModule } from "../../common/findFormAngular/genericFindForm/findForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { AssetTransactionComponent } from "./assetTransaction.component";
import { assetTransactionState } from "./assetTransaction.state";
import { AssetTransactionFormViewModule } from "./assetTransactionFormView/assetTransactionFormView.module";
import { AssetTransactionGridviewModule } from "./assetTransactionGridview/assetTransactionGridview.module";
import { AssetTransactionQueryModule } from "./assetTransactionQuery/assetTransactionQuery.module";
import { TipNavigationBarModule } from "../../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      //child modules
      AssetTransactionQueryModule,
      AssetTransactionGridviewModule,
      AssetTransactionFormViewModule,
      TipNavigationBarModule,
      UIRouterModule.forChild({
        states: [
            assetTransactionState
        ]
      }),
    ],
    declarations: [AssetTransactionComponent]
  })

class AssetTransactionModule { }

export { AssetTransactionModule };
