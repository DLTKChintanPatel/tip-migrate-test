import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupProcessReportTypeRelation } from './ncTypeSetupProcessReportTypeRelation.component';
import { ncTypeSetupProcessReportTypeRelationState } from './ncTypeSetupProcessReportTypeRelation.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupProcessReportTypeRelationState
      ]
    }),
  ],
  declarations: [NcTypeSetupProcessReportTypeRelation],
  entryComponents: []
})
class NcTypeSetupProcessReportTypeRelationModule { }

export { NcTypeSetupProcessReportTypeRelationModule };
