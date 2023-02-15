import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelProcessReportTypeComponent } from './ChTypeRelProcessReportType.component';
import { chTypeRelProcessReportTypeState } from './ChTypeRelProcessReportType.state';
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
        chTypeRelProcessReportTypeState
      ]
    }),
  ],
  declarations: [ChTypeRelProcessReportTypeComponent],
  entryComponents: []
})
class ChTypeRelProcessReportTypeModule { }

export { ChTypeRelProcessReportTypeModule };
