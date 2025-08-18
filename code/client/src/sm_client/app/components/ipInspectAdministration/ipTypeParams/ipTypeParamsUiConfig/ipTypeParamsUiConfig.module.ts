import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { ipTypeParamsUiConfigState } from ...;
import { IpTypeParamsUiConfig } from './ipTypeParamsUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { IpTypeParamsUiConfigCreateModule } from './ipTypeParamsUiConfigCreate/ipTypeParamsUiConfigCreate.module';
import { IpTypeParamsUiConfigIdentModule } from './IpTypeParamsUiConfigIdent/IpTypeParamsUiConfigIdent.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    IpTypeParamsUiConfigCreateModule,
    IpTypeParamsUiConfigIdentModule
  ],
  declarations: [ IpTypeParamsUiConfig ],
  
})
class IpTypeParamsUiConfigModule { }

export { IpTypeParamsUiConfigModule };
