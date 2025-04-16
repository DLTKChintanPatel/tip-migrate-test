import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { QueryBuilderComponent } from "./query-builder.component";
import { NgMultiSelectDropDownModule } from "ng-multiselect-dropdown";
import { TipQaUiModule } from "../tip-qa-ui/tip-qa-ui.module";
import { DxCheckBoxModule } from "devextreme-angular/ui/check-box";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { BinLocationFindFormModule } from "../../common/findFormAngular/binLocationFindForm/binLocationFindForm.module";
import { CaCodeFindFormModule } from "../../common/findFormAngular/caCodeFindForm/caCodeFindForm.module";
import { CategoryCodeFindFormModule } from "../../common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.module";
import { CauseCodeFindFormModule } from "../../common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module";
import { DefectCodeFindFormModule } from "../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";
import { DefectLocationFindFormModule } from "../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";
import { DispositionCodeFindFormModule } from "../../common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PersonnelIdFindFormModule } from "../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { PoNumberFindFormModule } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProcedureCodeFindFormModule } from "../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { ProductGroupFindFormModule } from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { SkillLevelFindFormModule } from "../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { DmCategoryFindFormModule } from "../../common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module";
import { KeywordFindFormModule } from "../../common/findFormAngular/keywordFindForm/keywordFindForm.module";
import { ProductSubGroupFindFormModule } from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { PartGroupFindFormModule } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { OperationFindFormModule } from "../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkShiftFindFormModule } from "../../common/findFormAngular/workShiftFindForm/workShiftFindForm.module";
import { ContractFindFormModule } from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { AssetFamilyFindFormModule } from "../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { ProcessFindFormModule } from "../../common/findFormAngular/processFindForm/processFindForm.module";
import { CommodityFindFormModule } from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        NgMultiSelectDropDownModule,
        TipQaUiModule,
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
        //Find form module imports - end
    ],
    declarations: [QueryBuilderComponent],
    exports: [
        QueryBuilderComponent
    ]
})
class QueryBuilderModule { }

export { QueryBuilderModule };