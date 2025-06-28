import { UIRouterModule } from '@uirouter/angular';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NotificationTemplateFindFormModule } from '../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';
import { FormsModule } from '@angular/forms';
import { chartWizardState } from './chatWizard.state';
import { ChartWizardComponent } from './chartWizard.component';

@NgModule({
    imports: [ 
        CommonModule,
        GridModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chartWizardState
            ]
        }),
    ],
    declarations: [ChartWizardComponent]
})
class ChartWizardModule { }
export { ChartWizardModule };