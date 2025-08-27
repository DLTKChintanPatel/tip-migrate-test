import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {spcParametersControlState} from [state file];
import {SpcParametersControl} from './spcParametersControl.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SpcParametersControl
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: []
})
class SpcParametersControlModule {
}

export {SpcParametersControlModule};
