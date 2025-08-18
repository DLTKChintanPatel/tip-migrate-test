import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CmTypeRelProcessReportComponent } from './cmTypeRelProcessReport.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeRelProcessReportState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CmTypeRelProcessReportComponent],
  
})
class CmTypeRelProcessReportModule { }

export { CmTypeRelProcessReportModule };
