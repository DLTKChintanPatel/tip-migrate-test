// MIGRATION: Replacing UI-Router with Angular Router
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NotificationTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipQaUiModule } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        NotificationTemplateFindFormModule,
        TipQaUiModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dataManager.component').then(m => m., )
  }
]),
        DataManagerComponent
    ],
})
class DataManagerModule { }

export { DataManagerModule };