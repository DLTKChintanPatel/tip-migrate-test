// LINT_TAG 4DD34ADA462CEAEAB0A03BD6E62089B5419CE6BF929B2C23CB4DF901220FE784

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { AssetTransactionGridviewComponent } from "./assetTransactionGridview.component";
import { assetTransactionGridviewState } from "./assetTransactionGridview.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      QueryBuilderModule,
      UIRouterModule.forChild({
        states: [
            assetTransactionGridviewState
        ]
      }),
    ],
    declarations: [AssetTransactionGridviewComponent]
  })

class AssetTransactionGridviewModule { }

export { AssetTransactionGridviewModule };
