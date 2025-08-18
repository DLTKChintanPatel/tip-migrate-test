import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelProductSubgroupComponent } from './ChTypeRelProductSubgroup.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { chTypeRelProductSubgroupState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProductSubGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProductSubGroupFindFormModule,
  ],
  declarations: [ChTypeRelProductSubgroupComponent],
  
})
class ChTypeRelProductSubgroupModule { }

export { ChTypeRelProductSubgroupModule };
