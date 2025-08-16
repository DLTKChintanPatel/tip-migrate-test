import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelProductSubgroupComponent } from './ChTypeRelProductSubgroup.component';
import { chTypeRelProductSubgroupState } from './ChTypeRelProductSubGroup.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProductSubGroupFindFormModule } from "../../../../../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chTypeRelProductSubgroupState
      ]
    }),
    ProductSubGroupFindFormModule,
  ],
  declarations: [ChTypeRelProductSubgroupComponent],
  
})
class ChTypeRelProductSubgroupModule { }

export { ChTypeRelProductSubgroupModule };
