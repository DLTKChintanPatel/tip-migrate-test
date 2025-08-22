import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AuditIdentificationComponent } from "./auditIdentification.component";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommodityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { MemoTextFindFormModule } from "src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import { PartGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { FormsModule } from "@angular/forms";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipAdminUiDrawerModule, TipUiSortableModule,
        GridModule,
        MemoTextFindFormModule,
        CommodityFindFormModule,
        PartNumberFindFormModule,
        ProcessFindFormModule,
        PartGroupFindFormModule,
        ReassigneeFindFormModule,
        SupplierFindFormModule,
        ProgramFindFormModule,
        ProjectFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        CustomerFindFormModule,
        DataSegmentFindFormModule,
        TipQaUiModule,
        AuditIdentificationComponent
    ],
})
class AuditIdentificationModule {};
export {AuditIdentificationModule}
