import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelProductGroupComponent } from './ChTypeRelProductGroup.component';
import { chTypeRelProductGroupState } from './ChTypeRelProductGroup.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProductGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chTypeRelProductGroupState
      ]
    }),
    ProductGroupFindFormModule,
  ],
  declarations: [ChTypeRelProductGroupComponent],
  entryComponents: []
})
class ChTypeRelProductGroupModule { }

export { ChTypeRelProductGroupModule };
