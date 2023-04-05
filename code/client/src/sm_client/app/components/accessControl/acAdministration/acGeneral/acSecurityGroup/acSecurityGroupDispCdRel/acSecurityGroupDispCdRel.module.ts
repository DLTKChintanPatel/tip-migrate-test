// // LINT_TAG C3EDE26DFE89A96F8DD5C576E5101A0B93C1FA97D6BC7E5ABADD0E12C555188D
'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupDispCdRelComponent } from "./acSecurityGroupDispCdRel.component";
import { acSecurityGroupDispCdRelState } from "./acSecurityGroupDispCdRel.state";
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
            acSecurityGroupDispCdRelState
        ]
      }),
    ],
    declarations: [AcSecurityGroupDispCdRelComponent]
  })

class AcSecurityGroupDispCdRelModule { }

export { AcSecurityGroupDispCdRelModule };