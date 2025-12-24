import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { SupplierCategoryUiConfigComponent } from "./supplierCategoryUiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SupplierCategoryUiConfigAddressModule } from "./supplierCategoryUiConfigAddress/supplierCategoryUiConfigAddress.module";
import { SupplierCategoryUiConfigCurrentRatingModule } from "./supplierCategoryUiConfigCurrentRating/supplierCategoryUiConfigCurrentRating.module";
import { SupplierCategoryUiConfigGeneralModule } from "./supplierCategoryUiConfigGeneral/supplierCategoryUiConfigGeneral.module";
import { SupplierCategoryUiConfigReportSetupModule } from "./supplierCategoryUiConfigReportSetup/supplierCategoryUiConfigReportSetup.module";
import { SupplierCategoryUiConfigSurveyResultsModule } from "./supplierCategoryUiConfigSurveyResults/supplierCategoryUiConfigSurveyResults.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        SupplierCategoryUiConfigAddressModule,
        SupplierCategoryUiConfigGeneralModule,
        SupplierCategoryUiConfigCurrentRatingModule,
        SupplierCategoryUiConfigReportSetupModule,
        SupplierCategoryUiConfigSurveyResultsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SupplierCategoryUiConfigComponent
    ],
})
  class SupplierCategoryUiConfigModule { }

export { SupplierCategoryUiConfigModule };