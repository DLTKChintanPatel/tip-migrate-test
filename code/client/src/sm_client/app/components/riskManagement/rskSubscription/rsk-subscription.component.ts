import { Component, input, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RskPwadmin } from "src/sm_client/app/common/dataservice/domain/rskPwadmin.model";
import { RskRecord } from "src/sm_client/app/common/dataservice/domain/rskRecord.model";
import  { Enums } from "src/sm_client/app/components/common/enums-angular";;
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipProcessSubscriptionComponent } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
import { ExtendedRskRecord } from "../riskManagement.domian";
import { RskSubscriptionDataSource, RskSubscriptionParentInfo } from "./rsk-subscription-data-source";

@Component({
    templateUrl: './rsk-subscription.component.html',
    standalone: true,
    selector: "tip-rsk-subscription",
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionComponent
    ],
    
})
export class RskSubscriptionComponent {
    enums = new Enums();
    rskSubscriptionGridContainer: string;
    rskSubscriptionGridGenericName: string;
    userData: any;
    lang = input<any>();
    parentInfo: RskSubscriptionParentInfo;
    rskProcessSubscriptionDataSource: RskSubscriptionDataSource;
    @ViewChild(TipProcessSubscriptionComponent) processSubscriptionComponent: TipProcessSubscriptionComponent;
    constructor(private angularDataService: AngularDataService) {
        this.rskSubscriptionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_SUBSCRIPTION_GRID_CONTAINER;
        this.rskSubscriptionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.rskProcessSubscriptionDataSource = new RskSubscriptionDataSource(this.angularDataService);
    }
    
    openRskSubscriptionPrompt(rskRecord: ExtendedRskRecord | RskRecord, rskPwadmin: RskPwadmin, supplierRestricted) {
        let params: RskSubscriptionParentInfo = {
            "rsksn": rskRecord.rsksn,
            "allowSubscribeOwnLogin": rskPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": rskPwadmin.allowSubscribeAllLogin,
            "supplier": rskRecord.rskSupplier,
            "siteCode": rskRecord.siteCode,
            "supplierRestricted": supplierRestricted
        };
        this.parentInfo = params;
        this.processSubscriptionComponent.openSubscriptionPrompt(params);
    }
}// Missing CommonModule export
