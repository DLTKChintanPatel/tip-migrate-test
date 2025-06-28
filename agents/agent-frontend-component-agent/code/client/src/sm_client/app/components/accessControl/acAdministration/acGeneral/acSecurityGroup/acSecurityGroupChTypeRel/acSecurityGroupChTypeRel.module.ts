// // LINT_TAG D386202747965082601F05C1FA144649EDF8F7983A99607B1B8D106C1EBE9B9B
// 'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupChTypeRelComponent } from "./acSecurityGroupChTypeRel.component";
import { acSecurityGroupChTypeRelState } from "./acSecurityGroupChTypeRel.state";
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
      UIRouterModule.forChild({
        states: [
            acSecurityGroupChTypeRelState
        ]
      }),
    ],
    declarations: [AcSecurityGroupChTypeRelComponent]
  })

class AcSecurityGroupChTypeRelModule { }

export { AcSecurityGroupChTypeRelModule };