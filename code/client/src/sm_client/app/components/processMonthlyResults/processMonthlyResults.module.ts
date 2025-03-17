import {CommonModule} from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";

import {ProcessMonthlyResults} from "./processMonthlyResults.component";
import {ProcessMonthlyResultsState} from "./processMonthlyResults.state";
import {SupplierFindFormModule} from "../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import {PartNumberFindFormModule} from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {CommodityFindFormModule} from "../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import {GenericCodeMaintenanceTabsModule} from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import {FormsModule} from "@angular/forms";
import {OneMonthModule} from "./oneMonth/oneMonth.module";
import {ThreeMonthModule} from "./threeMonth/threeMonth.module";
import {SixMonthModule} from "./sixMonth/sixMonth.module";
import {TwelveMonthModule} from "./twelveMonth/twelveMonth.module";
import {ReceivingDeliveryModule} from "./receivingDelivery/receivingDelivery.module";
import {ReceivingQualityModule} from "./receivingQuality/receivingQuality.module";
import {QualitativeModule} from "./qualitative/qualitative.module";
import {PoDeliveryModule} from "./poDelivery/poDelivery.module";
import {PmrNonconformanceModule} from "./pmrNonconformance/pmrNonconformance.module";
import {PmrCorrectiveActionModule} from "./pmrCorrectiveAction/pmrCorrectiveAction.module";
import {TipAttributeDirectivesModule} from "../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        UIRouterModule.forChild({
            states: [
                ProcessMonthlyResultsState
            ]
        }),
        SupplierFindFormModule,
        PartNumberFindFormModule,
        CommodityFindFormModule,
        GenericCodeMaintenanceTabsModule,
        OneMonthModule,
        ThreeMonthModule,
        SixMonthModule,
        TwelveMonthModule,
        ReceivingDeliveryModule,
        ReceivingQualityModule,
        QualitativeModule,
        PoDeliveryModule,
        PmrNonconformanceModule,
        PmrCorrectiveActionModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [ProcessMonthlyResults],
    
})
class ProcessMonthlyResultsModule {
}

export {ProcessMonthlyResultsModule};