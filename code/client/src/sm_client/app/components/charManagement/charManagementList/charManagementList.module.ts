import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CharManagementList } from './charManagementList.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately
    ],
  declarations: [CharManagementList],})
class CharManagementListModule { }

export { CharManagementListModule };
