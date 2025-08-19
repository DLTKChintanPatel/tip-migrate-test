// LINT_TAG 1196AF6BF82B72FBC7F414E6CA185110C913B3C0BE65472144ADED9FD2BD4083

import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupQueryComponent } from "./acSecurityGroupQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { acSecurityGroupQueryState } from ...;
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		  TipTrimSpaceModule,
      GridModule,
      FindFormModule,
      DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [AcSecurityGroupQueryComponent]
  })

class AcSecurityGroupQueryModule { }

export { AcSecurityGroupQueryModule };
