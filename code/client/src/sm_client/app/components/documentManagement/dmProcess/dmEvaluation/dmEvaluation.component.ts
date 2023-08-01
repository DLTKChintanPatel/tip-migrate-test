import { Component, OnInit, OnDestroy} from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "../dmProcess.domain";
import { DmProcessService } from "../dmProcess.service";
import { DmProcessCommonController } from "../dmProcessCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";


@Component({
    selector: 'dmEvaluation',
    templateUrl: './dmEvaluation.html'
})
export class DmEvaluationComponent extends DmProcessCommonController implements OnInit, OnDestroy {

	constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, 
        public dmProcessService: DmProcessService, notificationService: NotificationService) {
        super("dmEvaluation", domain, tipSharedService, dmProcessService);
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
        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.domain.setScreenViewOnly(true);
                    if (data.lockedBy != this.userData.loginId) {
                        let warningMessage = generateRecordLockInfoMessage(this.vari, data);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.notificationService) {
                        this.notificationService.subscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                    }
                }
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}