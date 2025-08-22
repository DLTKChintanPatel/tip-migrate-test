import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipPivotGridModule } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module';
import { TmPersonnelMasterListComponent } from './tmPersonnelMasterList.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { QueryBuilderModule } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module';

@NgModule({
    imports: [
        GridModule,
        TipPivotGridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmPersonnelMasterListComponent
    ],
})
class TmPersonnelMasterListModule { }

export { TmPersonnelMasterListModule };
