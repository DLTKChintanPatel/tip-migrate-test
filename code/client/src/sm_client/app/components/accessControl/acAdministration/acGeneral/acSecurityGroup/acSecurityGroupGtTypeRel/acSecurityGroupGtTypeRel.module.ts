// // LINT_TAG 45D56E4B6581CBD434B8C769BC270F73496C084A2BE240DFFD516F8F168642A5
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupGtTypeRelComponent } from "./acSecurityGroupGtTypeRel.component";
import { acSecurityGroupGtTypeRelState } from "./acSecurityGroupGtTypeRel.state";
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
            acSecurityGroupGtTypeRelState
        ]
      }),
    ],
    declarations: [AcSecurityGroupGtTypeRelComponent]
  })

class AcSecurityGroupGtTypeRelModule { }

export { AcSecurityGroupGtTypeRelModule };