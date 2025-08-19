import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { SnParamsCodeUsage } from "./snParamsCodeUsage.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { snParamsCodeUsageState } from ...;
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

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
  class SnParamsCodeUsageModule { }
  
