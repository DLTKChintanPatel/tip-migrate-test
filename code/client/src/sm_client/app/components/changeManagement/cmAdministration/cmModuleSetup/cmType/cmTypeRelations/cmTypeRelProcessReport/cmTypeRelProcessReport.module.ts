import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { CmTypeRelProcessReportComponent } from './cmTypeRelProcessReport.component';
import { cmTypeRelProcessReportState } from './cmTypeRelProcessReport.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    UIRouterModule.forChild({
      states: [ cmTypeRelProcessReportState ],
    }),
  ],
  declarations: [CmTypeRelProcessReportComponent],
  
})
class CmTypeRelProcessReportModule { }

export { CmTypeRelProcessReportModule };
