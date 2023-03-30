// LINT_TAG 70E4668847215FBB0136C25F67CD3A8DF7F6401AB14566D6F452068BF166A61C
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupRskTypeRelComponent } from "./acSecurityGroupRskTypeRel.component";
import { acSecurityGroupRskTypeRelState } from "./acSecurityGroupRskTypeRel.state";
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
            acSecurityGroupRskTypeRelState
        ]
      }),
    ],
    declarations: [AcSecurityGroupRskTypeRelComponent]
  })

class AcSecurityGroupRskTypeRelModule { }

export { AcSecurityGroupRskTypeRelModule };