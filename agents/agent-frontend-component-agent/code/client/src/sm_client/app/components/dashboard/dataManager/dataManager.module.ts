import { UIRouterModule } from '@uirouter/angular';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { dataManagerState } from './dataManager.state';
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
        UIRouterModule.forChild({
            states: [
                dataManagerState
            ]
        }),
    ],
    declarations: [DataManagerComponent]
})
class DataManagerModule { }
export { DataManagerModule };