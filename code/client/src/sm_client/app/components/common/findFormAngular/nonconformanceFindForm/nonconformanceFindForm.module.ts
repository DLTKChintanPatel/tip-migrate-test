import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { NonconformanceFindFormComponent } from "./nonconformanceFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

import { PartNumberFindFormModule } from '../partNumberFindForm/partNumberFindForm.module';
import { ReceiverFindFormModule } from '../receiverFindForm/receiverFindForm.module';
import { WorkOrderFindFormModule } from "../workOrderFindForm/workOrderFindForm.module";
import { SupplierFindFormModule } from '../supplierFindForm/supplierFindForm.module';
import { CommodityFindFormModule } from '../commodityFindForm/commodityFindForm.module';
import { FactoryFindFormModule } from '../factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from '../locationFindForm/locationFindForm.module';
import { CustomerFindFormModule } from '../customerFindForm/customerFindForm.module';
import { ProcessFindFormModule } from '../processFindForm/processFindForm.module';
import { WorkCenterFindFormModule } from '../workCenterFindForm/workCenterFindForm.module';
import { ProjectFindFormModule } from "../projectFindForm/projectFindForm.module";
import { ProgramFindFormModule } from '../programFindForm/programFindForm.module';
import { PartCriticalityFindFormModule } from '../partCriticalityFindForm/partCriticalityFindForm.module';
import { ProductGroupFindFormModule } from '../productGroupFindForm/productGroupFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        PartNumberFindFormModule,
        ReceiverFindFormModule,
        WorkOrderFindFormModule,
        SupplierFindFormModule,
        CommodityFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        CustomerFindFormModule,
        ProcessFindFormModule,
        WorkCenterFindFormModule,
        ProjectFindFormModule,
        ProgramFindFormModule,
        PartCriticalityFindFormModule,
        ProductGroupFindFormModule,
        TipDateFieldModule
    ],
    declarations: [
        NonconformanceFindFormComponent
    ],
    exports: [
        NonconformanceFindFormComponent
    ],})
class NonconformanceFindFormModule { }

export { NonconformanceFindFormModule };