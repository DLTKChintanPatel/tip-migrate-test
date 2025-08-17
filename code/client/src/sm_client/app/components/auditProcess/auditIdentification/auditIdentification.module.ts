import { CommonModule } from "@angular/common";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { auditIdentificationState } from "./auditIdentification.state";
import { AuditIdentificationComponent } from "./auditIdentification.component";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { CommodityFindFormModule } from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { MemoTextFindFormModule } from "../../common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import { PartGroupFindFormModule } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { ProcessFindFormModule } from "../../common/findFormAngular/processFindForm/processFindForm.module";
import { FormsModule } from "@angular/forms";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
		TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [auditIdentificationState]
        }),
        TipAdminUiDrawerModule,
        TipUiSortableModule,
    DragDropModule,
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
    ],
    declarations: [AuditIdentificationComponent]
})
class AuditIdentificationModule {};
export {AuditIdentificationModule}
