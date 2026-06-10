import { Component, input, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CmPwadmin } from "src/sm_client/app/common/dataservice/domain/cmPwadmin.model";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import  { Enums } from "src/sm_client/app/components/common/enums-angular";;
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipProcessSubscriptionComponent } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
import { ExtendedCmRecord } from "../changeManagement.domain";
import { CmSubscriptionDataSource, CmSubscriptionParentInfo } from "./cm-subscription-data-source";

@Component({
    selector: "tip-cm-subscription",
    templateUrl: './cm-subscription.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionComponent
    ]
})
export class CmSubscriptionComponent {
    enums = new Enums();
    cmSubscriptionGridContainer: string;
    cmSubscriptionGridGenericName: string;
    userData: any;
    lang = input<any>();
    parentInfo: CmSubscriptionParentInfo;
    cmProcessSubscriptionDataSource: CmSubscriptionDataSource;
    @ViewChild(TipProcessSubscriptionComponent) processSubscriptionComponent: TipProcessSubscriptionComponent;
    constructor(private angularDataService: AngularDataService) {
        this.cmSubscriptionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_SUBSCRIPTION_GRID_CONTAINER;
        this.cmSubscriptionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.cmProcessSubscriptionDataSource = new CmSubscriptionDataSource(this.angularDataService);
    }
    
    openCmSubscriptionPrompt(cmRecord: ExtendedCmRecord | CmRecord, cmPwadmin: CmPwadmin, supplierRestricted) {
        let params: CmSubscriptionParentInfo = {
            "cmsn": cmRecord.cmsn,
            "allowSubscribeOwnLogin": cmPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": cmPwadmin.allowSubscribeAllLogin,
            "supplier": cmRecord.cmSupplier,
            "siteCode": cmRecord.siteCode,
            "supplierRestricted": supplierRestricted
        };
        this.parentInfo = params;
        this.processSubscriptionComponent.openSubscriptionPrompt(params);
    }
}// Missing CommonModule export
