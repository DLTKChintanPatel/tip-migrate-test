import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SnParamsTraceableConfigDetails }  from './snParamsTraceableConfigDetails.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { BrowserModule } from "@angular/platform-browser";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { NotificationTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        NotificationTemplateFindFormModule,
        TipAttributeDirectivesModule,
        OperationFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        SnParamsTraceableConfigDetails
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: []
})
class SnParamsTraceableConfigDetailsModule { }

export { SnParamsTraceableConfigDetailsModule };
