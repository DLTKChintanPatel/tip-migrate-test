import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { LanguageOptionsModule } from "../../common/languageOptionsAngular/languageOptions.module";
import { SupplierCategoryUiConfigComponent } from "./supplierCategoryUiConfig.component";
import { supplierCategoryUiConfigState } from "./supplierCategoryUiConfig.state";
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
      UIRouterModule.forChild({
        states: [
            supplierCategoryUiConfigState
        ]
      }),
      
    ],
    declarations: [ SupplierCategoryUiConfigComponent ],
    entryComponents: []
  })
  class SupplierCategoryUiConfigModule { }
  
  export { SupplierCategoryUiConfigModule };