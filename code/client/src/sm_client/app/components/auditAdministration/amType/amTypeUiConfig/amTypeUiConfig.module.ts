import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { amTypeUiConfigState } from ...;
import { AmTypeUiConfigComponent } from './amTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { AmTypeUiConfigAmIdentificationModule } from "./amTypeUiConfigAmIdentification/amTypeUiConfigAmIdentification.module";
import { AmTypeUiConfigAmResultModule } from "./amTypeUiConfigAmResult/amTypeUiConfigAmResult.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    AmTypeUiConfigAmIdentificationModule,
    AmTypeUiConfigAmResultModule
  ],
  declarations: [ AmTypeUiConfigComponent ],
  
})
class AmTypeUiConfigModule { }

export { AmTypeUiConfigModule };
