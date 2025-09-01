

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipInfoDrilldownModule,
        TipQaUiModule,
        TipUiSortableModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./sourceIdentification.component').then(m => m., )
  }
]),
        SourceIdentificationComponent
    ],
})
export class SourceIdentificationModule {}

