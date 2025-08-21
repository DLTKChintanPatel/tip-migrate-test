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
import { DataManagerComponent } from './dataManager.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NotificationTemplateFindFormModule } from '../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';
import { TipQaUiModule } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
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
        RouterModule.forChild([])
    ],
    declarations: [DataManagerComponent],})
class DataManagerModule { }

export { DataManagerModule };