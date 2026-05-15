import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {
    TabInfo
} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {ImSetupDomain} from "./imSetup.domain";
import {
    TcmExcludedLocationCodeRequestDTO
} from "src/sm_client/app/common/dataservice/dto/tcmExcludedLocationCodeRequestDTO.model";
import {map} from "rxjs/operators";
import {signal} from '@angular/core';

export class ImSetupCommonController extends BaseComponentController {
    domain: ImSetupDomain;
    isFieldReadOnlySignal = signal<boolean>(true);

    constructor(name: string, imSetupDomain: ImSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, imSetupDomain, tipSharedService, router);
        this.domain = imSetupDomain;
        this.setAccess();
        this.updateIsFieldReadOnlySignal();
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.navigate([tab.url]);
        }
    }

    isFieldReadOnly() {
        return this.domain.isViewOnly() || !this.domain.recordEdited ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    updateIsFieldReadOnlySignal() {
        const isReadOnly = this.domain.isViewOnly() || !this.domain.recordEdited ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
        this.isFieldReadOnlySignal.set(isReadOnly);
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isRecordEdited() {
        return this.domain.newRecord || this.domain.recordEdited;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.activeSelectedRevision = this.domain.currentSelectedRecord.revision;
        this.loadExcludedLoactionList();
        this.domain.dispatchEvent('IM_REVISION_HISTORY_RECORD_CHANGED');
    }

    loadExcludedLoactionList() {
        let params: TcmExcludedLocationCodeRequestDTO = {
            "revision": this.domain.activeSelectedRevision,
            "businessUnit": this.userData.businessUnit,
        };
        this.tipSharedService.angularDataService.getExcludedLocationCodeList(params).pipe(map(result => result.body)).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.excludedLocationGridData = data.locateCodeList.map((element) => {
                    return {"locateCode": element};
                });
            }
        });
    }

    checkShouldPreventStateChange(leavingState: string, goingToState: string) {
        let shouldPreventStateChange = false;
        let tabList = ['revisionHistory', 'activation', 'validation', 'comments'];
        if (tabList.indexOf(this.name) != -1) {
            let allowedState = ['/app/imsetup/activation', '/app/imsetup/comments', '/app/imsetup/validation'];
            shouldPreventStateChange = this.isRecordEdited() && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo.leavingState, transitionInfo.goingToState);
                if (shouldPreventStateChange) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
