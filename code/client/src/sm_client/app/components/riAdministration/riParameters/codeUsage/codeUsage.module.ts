import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";

import { codeusageState } from './codeusage.state';
import { Codeusage } from './codeusage.component';
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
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
