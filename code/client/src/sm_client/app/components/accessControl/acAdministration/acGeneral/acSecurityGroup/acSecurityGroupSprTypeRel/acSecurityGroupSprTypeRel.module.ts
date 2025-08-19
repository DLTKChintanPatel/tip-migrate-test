// LINT_TAG D19415387908DE84570500324E54D1B9FE189BA58D675856DD04F87D13137E7E
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupSprTypeRelComponent } from "./acSecurityGroupSprTypeRel.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { acSecurityGroupSprTypeRelState } from ...;
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [AcSecurityGroupSprTypeRelComponent]
  })

class AcSecurityGroupSprTypeRelModule { }

export { AcSecurityGroupSprTypeRelModule };