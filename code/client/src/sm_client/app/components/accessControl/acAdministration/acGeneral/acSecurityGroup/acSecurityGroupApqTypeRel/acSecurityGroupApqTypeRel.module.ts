// // LINT_TAG 70E4668847215FBB0136C25F67CD3A8DF7F6401AB14566D6F452068BF166A61C
// 'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupApqTypeRelComponent } from "./acSecurityGroupApqTypeRel.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { acSecurityGroupApqTypeRelState } from ...;
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DispositionCodeFindFormModule } from "../../../../../common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      TipAttributeDirectivesModule,
      DispositionCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [AcSecurityGroupApqTypeRelComponent]
  })

class AcSecurityGroupApqTypeRelModule { }

export { AcSecurityGroupApqTypeRelModule };