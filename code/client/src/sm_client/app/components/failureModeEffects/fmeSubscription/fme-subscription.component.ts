import { FmeSubscriptionDataSource, FmeSubscriptionParentInfo } from './fme-subscription-data-source';
import { ExtendedFmeRecord } from './../failureModeEffects.domain';
import { Component, input, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import  { Enums } from "src/sm_client/app/components/common/enums-angular";;
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipProcessSubscriptionComponent } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
import { FmeRecord } from 'src/sm_client/app/common/dataservice/domain/fmeRecord.model';
import { FmePwadmin } from 'src/sm_client/app/common/dataservice/domain/fmePwadmin.model';

@Component({
    selector: "tip-fme-subscription",
    templateUrl: './fme-subscription.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionComponent
    ]
})
export class FmeSubscriptionComponent {
    enums = new Enums();
    fmeSubscriptionGridContainer: string;
    fmeSubscriptionGridGenericName: string;
    userData: any;
    lang = input<any>();
    parentInfo: FmeSubscriptionParentInfo;
    fmeProcessSubscriptionDataSource: FmeSubscriptionDataSource;
    @ViewChild(TipProcessSubscriptionComponent) processSubscriptionComponent: TipProcessSubscriptionComponent;
    constructor(private angularDataService: AngularDataService) {
        this.fmeSubscriptionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_SUBSCRIPTION_GRID_CONTAINER;
        this.fmeSubscriptionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.fmeProcessSubscriptionDataSource = new FmeSubscriptionDataSource(this.angularDataService);
    }
    
    openFmeSubscriptionPrompt(fmeRecord: ExtendedFmeRecord | FmeRecord, fmePwadmin: FmePwadmin, supplierRestricted) {
        let params: FmeSubscriptionParentInfo = {
            "fmesn": fmeRecord.fmesn,
            "allowSubscribeOwnLogin": fmePwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": fmePwadmin.allowSubscribeAllLogin,
            "supplier": fmeRecord.fmeSupplier,
            "siteCode": fmeRecord.siteCode,
            "supplierRestricted": supplierRestricted
        };
        this.parentInfo = params;
        this.processSubscriptionComponent.openSubscriptionPrompt(params);
    }
}// Missing CommonModule export
