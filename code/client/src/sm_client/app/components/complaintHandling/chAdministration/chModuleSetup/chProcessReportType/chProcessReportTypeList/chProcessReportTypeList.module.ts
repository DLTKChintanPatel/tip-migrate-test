import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./chProcessReportTypeList').then(m => m., )
  }
]),
        ChProcessReportTypeList
    ],
})
class ChProcessReportTypeListModule { }

export { ChProcessReportTypeListModule };
