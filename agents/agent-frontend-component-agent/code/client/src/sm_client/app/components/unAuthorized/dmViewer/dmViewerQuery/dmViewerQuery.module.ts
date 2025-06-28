import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { BrowserModule } from "@angular/platform-browser";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { DmCategoryFindFormModule } from "../../../common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module";
import { DmTypeFindFormModule } from "../../../common/findFormAngular/dmTypeFindForm/dmTypeFindForm.module";
import { FactoryFindFormModule } from "../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { KeywordFindFormModule } from "../../../common/findFormAngular/keywordFindForm/keywordFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { unauthorizedDocumentViewerQueryState } from "./dmViewerQuery.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    TipDateFieldModule,
    PartNumberFindFormModule,
    CustomerFindFormModule,
    SupplierFindFormModule,
    ProjectFindFormModule,
    ContractFindFormModule,
    ProgramFindFormModule,
    LocationFindFormModule,
    DepartmentFindFormModule,
    FactoryFindFormModule,
    DmTypeFindFormModule,
    DmCategoryFindFormModule,
    KeywordFindFormModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        unauthorizedDocumentViewerQueryState
      ]
    }),
  ],
})
class UnauthorizedDocumentViewerQueryModule { }

export { UnauthorizedDocumentViewerQueryModule };
