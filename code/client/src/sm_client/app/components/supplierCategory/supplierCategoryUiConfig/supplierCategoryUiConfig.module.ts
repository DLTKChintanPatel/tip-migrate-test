import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { LanguageOptionsModule } from "../../common/languageOptionsAngular/languageOptions.module";
import { SupplierCategoryUiConfigComponent } from "./supplierCategoryUiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { supplierCategoryUiConfigState } from ...;
import { SupplierCategoryUiConfigAddressModule } from "./supplierCategoryUiConfigAddress/supplierCategoryUiConfigAddress.moule";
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
        RouterModule      
    ],
    declarations: [ SupplierCategoryUiConfigComponent ],
    
  })
  class SupplierCategoryUiConfigModule { }
  
