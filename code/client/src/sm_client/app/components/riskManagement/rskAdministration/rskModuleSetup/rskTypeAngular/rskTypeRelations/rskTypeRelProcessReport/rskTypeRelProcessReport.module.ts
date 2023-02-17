import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { RskTypeRelProcessReport } from './rskTypeRelProcessReport.component';
import { rskTypeRelProcessReportState } from './rskTypeRelProcessReport.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    UIRouterModule.forChild({
      states: [ rskTypeRelProcessReportState ]
    }),
  ],
  declarations: [ RskTypeRelProcessReport ],
  entryComponents: []
})
class RskTypeRelProcessReportModule {}

export { RskTypeRelProcessReportModule };
