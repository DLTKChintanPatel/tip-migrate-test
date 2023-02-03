import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { amTypeUiConfigState } from './amTypeUiConfig.state';
import { AmTypeUiConfigComponent } from './amTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { AmTypeUiConfigIdentificationModule } from "./amTypeUiConfigAmIdentification/amTypeUiConfigAmIdentification.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        amTypeUiConfigState
      ]
    }),
    AmTypeUiConfigIdentificationModule
  ],
  declarations: [ AmTypeUiConfigComponent ],
  entryComponents: []
})
class AmTypeUiConfigModule { }

export { AmTypeUiConfigModule };
