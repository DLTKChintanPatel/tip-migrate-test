import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { CmTypeRelProcessReportComponent } from './cmTypeRelProcessReport.component';
import { cmTypeRelProcessReportState } from './cmTypeRelProcessReport.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        cmTypeRelProcessReportState
      ]
    }),
  ],
  declarations: [CmTypeRelProcessReportComponent],
  entryComponents: []
})
class CmTypeRelProcessReportModule { }

export { CmTypeRelProcessReportModule };
