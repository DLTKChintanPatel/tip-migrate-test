// // LINT_TAG 1160B08C2620FDFE24D061E1F1759B4040F686D7571B56C4C411661C8E61B0E7
'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupDmTypeRelComponent } from "./acSecurityGroupDmTypeRel.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { acSecurityGroupDmTypeRelState } from ...;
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
    declarations: [AcSecurityGroupDmTypeRelComponent]
  })

class AcSecurityGroupDmTypeRelModule { }

export { AcSecurityGroupDmTypeRelModule };