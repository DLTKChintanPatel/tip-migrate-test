import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { purchasingDetailState } from './purchasingDetail.state';
import { PurchasingDetail } from "./purchasingDetail.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                purchasingDetailState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ PurchasingDetail ]
})

export class PurchasingDetailModule {};