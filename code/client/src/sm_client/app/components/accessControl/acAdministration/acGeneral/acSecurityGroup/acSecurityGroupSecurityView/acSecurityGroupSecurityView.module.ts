// LINT_TAG 5570A16735D811C98452BE8CD05725083FE2F1167F1D3347E5AD1DAEB10663F8
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { AcSecurityGroupSecurityViewComponent } from "./acSecurityGroupSecurityView.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { acSecurityGroupSecurityViewState } from ...;
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		  TipTrimSpaceModule,
      TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [AcSecurityGroupSecurityViewComponent]
  })

class AcSecurityGroupSecurityViewModule { }

export { AcSecurityGroupSecurityViewModule };