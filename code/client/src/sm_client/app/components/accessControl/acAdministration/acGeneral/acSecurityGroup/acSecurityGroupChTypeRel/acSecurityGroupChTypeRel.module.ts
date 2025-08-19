// // LINT_TAG D386202747965082601F05C1FA144649EDF8F7983A99607B1B8D106C1EBE9B9B
// 'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupChTypeRelComponent } from "./acSecurityGroupChTypeRel.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { acSecurityGroupChTypeRelState } from ...;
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
    declarations: [AcSecurityGroupChTypeRelComponent]
  })

class AcSecurityGroupChTypeRelModule { }

export { AcSecurityGroupChTypeRelModule };