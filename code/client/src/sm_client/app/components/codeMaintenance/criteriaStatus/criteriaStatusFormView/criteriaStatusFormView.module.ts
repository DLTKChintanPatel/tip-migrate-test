import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CriteriaStatusFormView } from './criteriaStatusFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: tipInfoDrilldown module doesn't exist - commenting out during Angular 20 upgrade
// import { TipInfoDrilldownModule } from 'src/sm_client/app/components/tipBasicComponents/tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        TipAttributeDirectivesModule,
        // TipInfoDrilldownModule, // MIGRATION: Module disabled during Angular 20 upgrade
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        CriteriaStatusFormView
    ],
})
class CriteriaStatusFormViewModule { }

export { CriteriaStatusFormViewModule };
