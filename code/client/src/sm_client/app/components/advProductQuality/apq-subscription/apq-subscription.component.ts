import { Component, Input, ViewChild } from "@angular/core";
import Enums from "../../common/enums";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqSubscriptionDataSource, ApqSubscriptionParentInfo } from "./apq-subscription-data-source";
import { TipProcessSubscriptionComponent } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
import { ApqRecord } from "src/sm_client/app/common/dataservice/domain/apqRecord.model";
import { ApqPwadmin } from "src/sm_client/app/common/dataservice/domain/apqPwadmin.model";
import { ExtendedApqRecord } from "../advProductQuality.domain";
@Component({
    templateUrl: './apq-subscription.component.html',
    selector: "tip-apq-subscription"
})
export class ApqSubscriptionComponent {
    enums = new Enums();
    apqSubscriptionGridContainer: string;
    apqSubscriptionGridGenericName: string;
    userData: any;
    @Input() vari: any;
    parentInfo: ApqSubscriptionParentInfo;
    apqProcessSubscriptionDataSource: ApqSubscriptionDataSource;
    @ViewChild(TipProcessSubscriptionComponent) processSubscriptionComponent: TipProcessSubscriptionComponent;
    constructor(private angularDataService: AngularDataService) {
        this.apqSubscriptionGridContainer = this.enums.APQ_SUBSCRIPTION_GRID_CONTAINER;
        this.apqSubscriptionGridGenericName = this.enums.APQ_SUBSCRIPTION_GRID_GENERIC_NAME;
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
}