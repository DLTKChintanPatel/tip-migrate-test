import { Component, input, ViewChild, } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import  { Enums } from "src/sm_client/app/components/common/enums-angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqSubscriptionDataSource, ApqSubscriptionParentInfo } from "./apq-subscription-data-source";
import { TipProcessSubscriptionComponent } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
import { ApqRecord } from "src/sm_client/app/common/dataservice/domain/apqRecord.model";
import { ApqPwadmin } from "src/sm_client/app/common/dataservice/domain/apqPwadmin.model";
import { ExtendedApqRecord } from "../advProductQuality.domain";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
@Component({
    selector: "tip-apq-subscription",
    templateUrl: './apq-subscription.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionComponent
    ]
})
export class ApqSubscriptionComponent {
    enums = new Enums();
    apqSubscriptionGridContainer: string;
    apqSubscriptionGridGenericName: string;
    userData: any;
    lang = input<any>();
    parentInfo: ApqSubscriptionParentInfo;
    apqProcessSubscriptionDataSource: ApqSubscriptionDataSource;
    @ViewChild(TipProcessSubscriptionComponent) processSubscriptionComponent: TipProcessSubscriptionComponent;
    constructor(private angularDataService: AngularDataService) {
        this.apqSubscriptionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_SUBSCRIPTION_GRID_CONTAINER;
        this.apqSubscriptionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.apqProcessSubscriptionDataSource = new ApqSubscriptionDataSource(this.angularDataService);
    }
    
    openApqSubscriptionPrompt(apqRecord: ExtendedApqRecord | ApqRecord, apqPwadmin: ApqPwadmin, supplierRestricted) {
        let params: ApqSubscriptionParentInfo = {
            "apqsn": apqRecord.apqsn,
            "allowSubscribeOwnLogin": apqPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": apqPwadmin.allowSubscribeAllLogin,
            "supplier": apqRecord.apqSupplier,
            "siteCode": apqRecord.siteCode,
            "supplierRestricted": supplierRestricted
        };
        this.parentInfo = params;
        this.processSubscriptionComponent.openSubscriptionPrompt(params);
    }
}// Missing CommonModule export
