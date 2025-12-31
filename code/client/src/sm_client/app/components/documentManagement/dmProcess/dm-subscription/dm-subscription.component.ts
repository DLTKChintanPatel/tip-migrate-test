import { Component, input, viewChild, signal, ChangeDetectionStrategy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DmSubscriptionDataSource, DmSubscriptionParentInfo } from "./dm-subscription-data-source";
import { DmDocument } from "src/sm_client/app/common/dataservice/domain/dmDocument.model";
import { DmPwadmin } from "src/sm_client/app/common/dataservice/domain/dmPwadmin.model";
import { TipProcessSubscriptionComponent } from "../../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";

@Component({
    selector: "tip-dm-subscription",
    templateUrl: './dm-subscription.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmSubscriptionComponent {
    lang = input<any>();

    dmSubscriptionGridContainer: string;
    dmSubscriptionGridGenericName: string;
    parentInfo = signal<DmSubscriptionParentInfo>(null);
    dmProcessSubscriptionDataSource: DmSubscriptionDataSource;

    // Signal-based view children
    processSubscriptionComponent = viewChild.required<TipProcessSubscriptionComponent>(TipProcessSubscriptionComponent);

    constructor(private angularDataService: AngularDataService) {
        this.dmSubscriptionGridContainer = 'dmSubscriptionGridContainer';
        this.dmSubscriptionGridGenericName = 'dmSubscriptionGridGenericName';
        this.dmProcessSubscriptionDataSource = new DmSubscriptionDataSource(this.angularDataService);
    }
    
    openDmSubscriptionPrompt(dmRecord: DmDocument, dmPwadmin: DmPwadmin) {
        let params: DmSubscriptionParentInfo = {
            "dmsn": dmRecord.dmsn,
            "allowSubscribeOwnLogin": dmPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": dmPwadmin.allowSubscribeAllLogin
        };
        this.parentInfo.set(params);
        this.processSubscriptionComponent().openSubscriptionPrompt(params);
    }
}