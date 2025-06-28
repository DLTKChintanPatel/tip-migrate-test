// LINT_TAG D19415387908DE84570500324E54D1B9FE189BA58D675856DD04F87D13137E7E
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupSprTypeRelComponent } from "./acSecurityGroupSprTypeRel.component";
import { acSecurityGroupSprTypeRelState } from "./acSecurityGroupSprTypeRel.state";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            acSecurityGroupSprTypeRelState
        ]
      }),
    ],
    declarations: [AcSecurityGroupSprTypeRelComponent]
  })

class AcSecurityGroupSprTypeRelModule { }

export { AcSecurityGroupSprTypeRelModule };