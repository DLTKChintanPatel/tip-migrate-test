import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SnParamsCodeUsage } from "./snParamsCodeUsage.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ SnParamsCodeUsage ],
  })
  @NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class SnParamsCodeUsageModule { }

export { SnParamsCodeUsageModule };