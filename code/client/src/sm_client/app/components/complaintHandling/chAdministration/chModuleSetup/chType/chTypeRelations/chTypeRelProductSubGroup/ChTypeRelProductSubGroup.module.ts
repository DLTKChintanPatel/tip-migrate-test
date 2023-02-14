import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelProductSubgroupComponent } from './ChTypeRelProductSubgroup.component';
import { chTypeRelProductSubgroupState } from './ChTypeRelProductSubGroup.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProductSubGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productSubgroupFindForm/productSubgroupFindForm.module";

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
  entryComponents: []
})
class ChTypeRelProductSubgroupModule { }

export { ChTypeRelProductSubgroupModule };
