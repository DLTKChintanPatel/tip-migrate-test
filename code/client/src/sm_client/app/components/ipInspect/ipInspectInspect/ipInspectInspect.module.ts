import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {IpInspectIdent} from "./ipInspectIdent.component";
import {IpInspectIdentState} from "./IpInspectIdentState.state";
import {TipInfoDrilldownModule} from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import {ProgramFindFormModule} from "../../common/findFormAngular/programFindForm/programFindForm.module";
import {LoginIdFindFormModule} from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import {PartNumberFindFormModule} from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {CommodityFindFormModule} from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import {PartGroupFindFormModule} from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import {ProductGroupFindFormModule} from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import {ProductSubGroupFindFormModule} from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import {ProjectFindFormModule} from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import {ContractFindFormModule} from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import {WorkCenterFindFormModule} from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import {CustomerFindFormModule} from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import {AlternatePartFindFormModule} from "../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import {PartCriticalityFindFormModule} from "../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import {FracasIdentifierFindFormModule} from "../../common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.module";
import {WorkOrderFindFormModule} from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import {WarehouseFindFormModule} from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {FactoryFindFormModule} from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {IpInspectInspectState} from "./ipInspectInspect.state";
import {IpInspectInspect} from "./ipInspectInspect.component";
import {TipSkillLevelOverrideModule} from "../../common/tipSkillLevelOverride/tipSkillLevelOverride.module";
import {AssetNumberFindFormModule} from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import {TipSkillValidationModule} from "../../common/tipSkillValidation/tipSkillValidation.module";
import {MemoTextFindFormModule} from "../../common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import {CommonCriteriaFindFormModule} from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {TipAttachmentBarModule} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                IpInspectInspectState
            ]
        }),
        TipSkillLevelOverrideModule,
        AssetNumberFindFormModule,
        TipSkillValidationModule,
        TipInfoDrilldownModule,
        MemoTextFindFormModule,
        CommonCriteriaFindFormModule,
        TipAttachmentBarModule,
        GridModule,


    ],
    declarations: [IpInspectInspect]
})
class IpInspectInspectModule { }

export { IpInspectInspectModule };
