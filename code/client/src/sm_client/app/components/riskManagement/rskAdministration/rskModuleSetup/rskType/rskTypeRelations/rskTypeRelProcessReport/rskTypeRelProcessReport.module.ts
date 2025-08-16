import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { RskTypeRelProcessReport } from './rskTypeRelProcessReport.component';
import { rskTypeRelProcessReportState } from './rskTypeRelProcessReport.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';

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
  
})
class RskTypeRelProcessReportModule {}

export { RskTypeRelProcessReportModule };
