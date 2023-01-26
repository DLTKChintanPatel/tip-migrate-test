import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiParameters }  from './riParameters.component';
import { riParametersState } from './riParameters.state';
import { FormsModule } from "@angular/forms";
import { ActivationModule } from "./activation/activation.module";
import { CodeusageModule } from "./codeUsage/codeUsage.module";
import { IntegrationModule } from "./integration/integration.module";
@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    ActivationModule,
    CodeusageModule,
    IntegrationModule,
    UIRouterModule.forChild({
      states: [
        riParametersState
      ]
    }),
  ],
  declarations: [ RiParameters ],
  entryComponents: []
})
class RiParametersModule { }

export { RiParametersModule };
