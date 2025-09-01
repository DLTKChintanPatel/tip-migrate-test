// MIGRATION: Replacing UI-Router with Angular Router
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NotificationTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { FormsModule } from '@angular/forms';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ChartWizardComponent  } from './chartWizard.component';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        ChartWizardComponent
    ],
})
class ChartWizardModule { }

export { ChartWizardModule };