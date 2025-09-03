import { Component, Input, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DmSubscriptionDataSource, DmSubscriptionParentInfo } from "./dm-subscription-data-source";
import { DmDocument } from "src/sm_client/app/common/dataservice/domain/dmDocument.model";
import { DmPwadmin } from "src/sm_client/app/common/dataservice/domain/dmPwadmin.model";
import { TipProcessSubscriptionComponent } from "../../../tipProcessComponents/tip-process-subscription/tip-process-subscription.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
@Component({
    selector: "tip-dm-subscription",
    templateUrl: './dm-subscription.component.html',
    standalone: true;
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        ReassigneeFindFormComponent,
        TipProcessSubscriptionComponent
    ]
})
export class DmSubscriptionComponent {
    dmSubscriptionGridContainer: string;
    dmSubscriptionGridGenericName: string;
    userData: any;
    @Input() vari: any;
    parentInfo: DmSubscriptionParentInfo;
    dmProcessSubscriptionDataSource: DmSubscriptionDataSource;
    @ViewChild(TipProcessSubscriptionComponent) processSubscriptionComponent: TipProcessSubscriptionComponent;
    constructor(private angularDataService: AngularDataService) {
        this.dmSubscriptionGridContainer = 'dmSubscriptionGridContainer';
        this.dmProcessSubscriptionDataSource = new DmSubscriptionDataSource(this.angularDataService);
    }
    
    openDmSubscriptionPrompt(dmRecord: DmDocument, dmPwadmin: DmPwadmin) {
        let params: DmSubscriptionParentInfo = {
            "dmsn": dmRecord.dmsn,
            "allowSubscribeOwnLogin": dmPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": dmPwadmin.allowSubscribeAllLogin
        };
        this.parentInfo = params;
        this.processSubscriptionComponent.openSubscriptionPrompt(params);
    }
}// Missing CommonModule export
