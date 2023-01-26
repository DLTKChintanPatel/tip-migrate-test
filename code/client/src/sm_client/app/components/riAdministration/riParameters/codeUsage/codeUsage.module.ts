import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { codeusageState } from './codeusage.state';
import { Codeusage } from './codeusage.component';
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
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
