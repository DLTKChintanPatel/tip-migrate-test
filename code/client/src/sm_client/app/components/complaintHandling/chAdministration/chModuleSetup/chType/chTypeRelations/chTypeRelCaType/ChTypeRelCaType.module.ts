import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelCaTypeComponent } from './ChTypeRelCaType.component';
import { chTypeRelCaTypeState } from './ChTypeRelCaType.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chTypeRelCaTypeState
      ]
    }),
  ],
  declarations: [ChTypeRelCaTypeComponent],
  entryComponents: []
})
class ChTypeRelCaTypeModule { }

export { ChTypeRelCaTypeModule };
