import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { QueryBuilderComponent } from "./query-builder.component";
import { NgMultiSelectDropDownModule } from "ng-multiselect-dropdown";
// MIGRATION: TipQaUiModule removed - QueryBuilderComponent (standalone) now imports TipQaUiSignalComponent directly
// import { TipQaUiModule } from "../tip-qa-ui/tip-qa-ui.module";
import { DxCheckBoxModule } from "devextreme-angular/ui/check-box";
import { BinLocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/binLocationFindForm/binLocationFindForm.module";
import { CaCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/caCodeFindForm/caCodeFindForm.module";
import { CategoryCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.module";
import { CauseCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module";
import { DefectCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";
import { DefectLocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";
import { DispositionCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProcedureCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { ProductGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { DmCategoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module";
import { KeywordFindFormModule } from "src/sm_client/app/components/common/findFormAngular/keywordFindForm/keywordFindForm.module";
import { ProductSubGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { PartGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkShiftFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workShiftFindForm/workShiftFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { AssetFamilyFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { CommodityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        NgMultiSelectDropDownModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        //Find form module imports - start
        BinLocationFindFormModule,
        CaCodeFindFormModule,
        CategoryCodeFindFormModule,
        CauseCodeFindFormModule,
        ContractFindFormModule,
        DefectCodeFindFormModule,
        DefectLocationFindFormModule,
        DispositionCodeFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        LoginIdFindFormModule,
        PartNumberFindFormModule,
        PersonnelIdFindFormModule,
        PoNumberFindFormModule,
        ProcedureCodeFindFormModule,
        ProductGroupFindFormModule,
        ProgramFindFormModule,
        ProjectFindFormModule,
        SkillLevelFindFormModule,
        SupplierFindFormModule,
        WorkCenterFindFormModule,
        WorkOrderFindFormModule,
        DmCategoryFindFormModule,
        KeywordFindFormModule,
        ProductSubGroupFindFormModule,
        PartGroupFindFormModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        OperationFindFormModule,
        WorkShiftFindFormModule,
        ReassigneeFindFormModule,
        ProcessFindFormModule,
        CommodityFindFormModule,
        CustomerFindFormModule,
        QueryBuilderComponent],
    exports: [
        QueryBuilderComponent
    ]
})
class QueryBuilderModule { }

export { QueryBuilderModule };