// // LINT_TAG 3CAC0B4E628B39194040399B04A971815D4E001AAD5FD7872B8574809B1C2405
// 'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupCmTypeRelComponent } from "./acSecurityGroupCmTypeRel.component";
import { acSecurityGroupCmTypeRelState } from "./acSecurityGroupCmTypeRel.state";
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
            acSecurityGroupCmTypeRelState
        ]
      }),
    ],
    declarations: [AcSecurityGroupCmTypeRelComponent]
  })

class AcSecurityGroupCmTypeRelModule { }

export { AcSecurityGroupCmTypeRelModule };