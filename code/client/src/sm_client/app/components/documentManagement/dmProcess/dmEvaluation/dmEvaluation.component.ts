import { Router, RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "../dmProcess.domain";
import { DmProcessService } from "../dmProcess.service";
import { DmProcessCommonController } from "../dmProcessCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { NavigationService } from "src/sm_client/app/services/navigation.service";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";

@Component({
    selector: 'dmEvaluation',
    templateUrl: './dmEvaluation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],})
export class DmEvaluationComponent extends DmProcessCommonController implements OnInit, OnDestroy {

	constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, 
        public dmProcessService: DmProcessService, notificationService: NotificationService, 
        public navigationService: NavigationService, router: Router) {
        super("dmEvaluation", domain, tipSharedService, dmProcessService, notificationService, router);
        this.domain = domain;
        this.dmProcessService = dmProcessService;
        this.notificationService = notificationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
        this.disObsoleteBtn(false);
        this.domain.setProcessEnabled(false);
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(this.domain.dmData);
        }
        if(this.isDifferentBusinessUnit()) {
            this.domain.setScreenViewOnly(true);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
