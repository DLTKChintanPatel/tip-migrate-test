import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { codeusageState } from './codeusage.state';
import { Codeusage } from './codeusage.component';
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        codeusageState
      ]
    }),
  ],
  declarations: [Codeusage]
})
class CodeusageModule { }

export { CodeusageModule };
