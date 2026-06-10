import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {SupplierCommAdminDomain} from "./supplierCommAdmin.domain";
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

export class SupplierCommAdminCommonController extends BaseComponentController {
    domain: SupplierCommAdminDomain;

    constructor(name: string, supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, supplierCommAdminDomain, tipSharedService, router);
        this.domain = supplierCommAdminDomain;
        this.setAccess();
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.navigate([tab.url]);
        }
    }

    isFieldReadOnly() {
        return this.domain.isViewOnly() ||
            (this.domain.newRecord == false &&
                (isObjectNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    isRecordEdited() {
        return this.domain.newRecord || this.domain.recordEdited;
    }

    checkShouldPreventStateChange(leavingState: string, goingToState: string) {
        let shouldPreventStateChange = false;
        let supplierLetterTabList = ['commLetterList', 'commHeader', 'commIntro', 'commBody',
            'commChart', 'commClosing'];
        if (supplierLetterTabList.indexOf(this.name) != -1) {
            let allowedState = [
                '/app/suppliermanagement/suppliercommadmin/header',
                '/app/suppliermanagement/suppliercommadmin/introduction',
                '/app/suppliermanagement/suppliercommadmin/bodytext',
                '/app/suppliermanagement/suppliercommadmin/chart',
                '/app/suppliermanagement/suppliercommadmin/closing'
            ];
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
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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