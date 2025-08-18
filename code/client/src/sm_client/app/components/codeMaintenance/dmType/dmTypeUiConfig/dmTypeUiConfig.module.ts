import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { dmTypeUiConfigState } from ...;
import { DmTypeUiConfig } from './dmTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { DmTypeUiConfigDmParentDocumentModule } from './dmTypeUiConfigDmParentDocument/dmTypeUiConfigDmParentDocument.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DmTypeUiConfigDmParentDocumentModule,],
  declarations: [ DmTypeUiConfig ],
  
})
class DmTypeUiConfigModule { }

export { DmTypeUiConfigModule };
