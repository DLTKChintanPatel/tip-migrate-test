import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { NcProcessReportTypeList } from './ncProcessReportTypeList.component';
import {GridModule} from '../../../../tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([])
    ],
  declarations: [NcProcessReportTypeList],})
class NcProcessReportTypeListModule { }

export { NcProcessReportTypeListModule };
