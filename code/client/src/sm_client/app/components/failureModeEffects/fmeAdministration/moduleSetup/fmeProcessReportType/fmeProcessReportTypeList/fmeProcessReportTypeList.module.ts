import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FmeProcessReportTypeList } from './fmeProcessReportTypeList.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([])
    ],
  declarations: [FmeProcessReportTypeList],})
class FmeProcessReportTypeListModule { }

export { FmeProcessReportTypeListModule };
