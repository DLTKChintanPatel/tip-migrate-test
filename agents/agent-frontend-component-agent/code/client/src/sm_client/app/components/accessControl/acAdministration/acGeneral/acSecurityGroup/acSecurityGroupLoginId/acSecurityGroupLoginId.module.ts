// LINT_TAG D2D9BE42FE0969BDEA5D83FE81716F945B7F88C9337121C052475D1BE69342D7
'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupLoginIdComponent } from "./acSecurityGroupLoginId.component";
import { acSecurityGroupLoginIdState } from "./acSecurityGroupLoginId.state";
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
            acSecurityGroupLoginIdState
        ]
      }),
    ],
    declarations: [AcSecurityGroupLoginIdComponent]
  })

class AcSecurityGroupLoginIdModule { }

export { AcSecurityGroupLoginIdModule };