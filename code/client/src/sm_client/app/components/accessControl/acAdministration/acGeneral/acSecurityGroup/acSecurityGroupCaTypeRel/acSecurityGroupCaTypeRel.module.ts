// // LINT_TAG FCD46B10F6D82B90763257B2B2BC3C2943706ADABD81E1C17504FCA4C2381FAF
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupCaTypeRelComponent } from "./acSecurityGroupCaTypeRel.component";
import { acSecurityGroupCaTypeRelState } from "./acSecurityGroupCaTypeRel.state";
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
            acSecurityGroupCaTypeRelState
        ]
      }),
    ],
    declarations: [AcSecurityGroupCaTypeRelComponent]
  })

class AcSecurityGroupCaTypeRelModule { }

export { AcSecurityGroupCaTypeRelModule };