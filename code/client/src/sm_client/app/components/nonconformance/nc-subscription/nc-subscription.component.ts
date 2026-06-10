import { Component, input, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import  { Enums } from "src/sm_client/app/components/common/enums-angular";;
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NcSubscriptionDataSource, NcSubscriptionParentInfo } from "./nc-subscription-data-source";
import { TipProcessSubscriptionComponent } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
import { ExtendedNonconform } from "../nonconformanceCommon.controller";
import { Nonconform } from "src/sm_client/app/common/dataservice/domain/nonconform.model";
import { NcPwadmin } from "src/sm_client/app/common/dataservice/domain/ncPwadmin.model";
@Component({
    templateUrl: './nc-subscription.component.html',
    standalone: true,
    selector: "tip-nc-subscription",
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionComponent
    ],
    
})
export class NcSubscriptionComponent {
    enums = new Enums();
    ncSubscriptionGridContainer: string;
    ncSubscriptionGridGenericName: string;
    userData: any;
    lang = input<any>();
    parentInfo: NcSubscriptionParentInfo;
    ncProcessSubscriptionDataSource: NcSubscriptionDataSource;
    @ViewChild(TipProcessSubscriptionComponent) processSubscriptionComponent: TipProcessSubscriptionComponent;
    constructor(private angularDataService: AngularDataService) {
        this.ncSubscriptionGridContainer = 'ncSubscriptionGridContainer';
        this.ncSubscriptionGridGenericName = 'ncSubscriptionGridGenericName';
        this.ncProcessSubscriptionDataSource = new NcSubscriptionDataSource(this.angularDataService);
    }
    
    openNcSubscriptionPrompt(ncRecord: ExtendedNonconform | Nonconform, ncPwadmin: NcPwadmin, supplierRestricted) {
        let params: NcSubscriptionParentInfo = {
            "ncsn": ncRecord.ncsn,
            "allowSubscribeOwnLogin": ncPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": ncPwadmin.allowSubscribeAllLogin,
            "supplier": ncRecord.ncSupplier,
            "siteCode": ncRecord.siteCode,
            "supplierRestricted": supplierRestricted
        };
        this.parentInfo = params;
        this.processSubscriptionComponent.openSubscriptionPrompt(params);
    }
}// Missing CommonModule export
