import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { fmeIdentificationState } from "./fmeIdentification.state";
import { FmeIdentificationComponent } from "./fmeIdentification.component";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { PoNumberFindFormModule } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { AlternatePartFindFormModule } from "../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import { ContractFindFormModule } from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CorrectiveActionFindFormModule } from "../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { NonconformanceFindFormModule } from "../../common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module";
import { ProductGroupFindFormModule } from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { ProductSubGroupFindFormModule } from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ComplaintFindFormModule } from "../../common/findFormAngular/complaintFindForm/complaintFindForm.module";
import { AuditFindFormModule } from "../../common/findFormAngular/auditFindForm/auditFindForm.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        CommonModule, 
        FormsModule,
        UIRouterModule.forChild({
            states: [fmeIdentificationState]
        }),
        TipZoomMemoFormModule,
        DataSegmentFindFormModule,
        PoNumberFindFormModule,
        SupplierFindFormModule,
        PartNumberFindFormModule,
        ProgramFindFormModule,
        ProjectFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        ContractFindFormModule,
        CustomerFindFormModule,
        WorkOrderFindFormModule,
        WorkCenterFindFormModule,
        AlternatePartFindFormModule,
        CorrectiveActionFindFormModule,
        NonconformanceFindFormModule,
        ComplaintFindFormModule,
        AuditFindFormModule,
        LoginIdFindFormModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
        TipAttachmentBarModule,
    ],
    declarations: [FmeIdentificationComponent]
})
export class FmeIdentificationModule {};