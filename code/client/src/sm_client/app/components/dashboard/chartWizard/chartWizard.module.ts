// MIGRATION: Replacing UI-Router with Angular Routerimport { UIRouterModule } from '@uirouter/angular';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NotificationTemplateFindFormModule } from '../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';
import { FormsModule } from '@angular/forms';
// MIGRATION: State files will be converted to Angular Router routes
// import { chartWizardState } from ...;
import { ChartWizardComponent } from './chartWizard.component';
@NgModule({
    imports: [ 
        CommonModule,
        GridModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ChartWizardComponent]
})
class ChartWizardModule { }
