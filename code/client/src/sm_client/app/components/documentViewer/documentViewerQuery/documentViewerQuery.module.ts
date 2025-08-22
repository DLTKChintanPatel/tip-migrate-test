import { NgModule  } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RouterModule } from "@angular/router";
import { DocumentViewerQuery } from './documentViewerQuery.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { BrowserModule } from "@angular/platform-browser";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { DmTypeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmTypeFindForm/dmTypeFindForm.module";
import { DmCategoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module";
import { KeywordFindFormModule } from "src/sm_client/app/components/common/findFormAngular/keywordFindForm/keywordFindForm.module";
import { DepartmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

import { DxCheckBoxModule } from 'devextreme-angular';
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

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
        LoginIdFindFormModule,
        GridModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DocumentViewerQuery
    ],
})
class DocumentViewerQueryModule { }

export { DocumentViewerQueryModule };
