import { Router } from '@angular/router';
import BaseComponentController from "../../../../baseComponent.controller";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {GlobalProductParametersDomain} from "./globalProductParameters.domain";
import * as lodash from 'lodash';
import {map} from "rxjs/operators";
import {
    TipAttachmentBarComponent
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

export class GlobalProductParametersCommonController extends BaseComponentController {
    domain: GlobalProductParametersDomain;

    hasSavedAttachmentBars: boolean;

    constructor(name: string, globalProductParametersDomain: GlobalProductParametersDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
        this.setAccess();
    }

    navToTab(url: string, params?: any, reload?: boolean): void {
        if (reload) {
            this.router.navigate([this.navigationService.getRouteForState(url)], { queryParams: params, skipLocationChange: false });
        } else {
            this.router.navigate([this.navigationService.getRouteForState(url)], { queryParams: params });
        }

    }

    setAccess(): void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        this.domain.accessType = this.userData.menuAccessMap.ACfrmGSetup332 ? this.userData.menuAccessMap.ACfrmGSetup332.accessType : 'V';
        if (this.domain.accessType && this.domain.accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getGSetup() : void {
        let params = {
        };
        this.tipSharedService.angularDataService.getGSetup(params).pipe(map(response => response.body))
            .subscribe(result => {
                if (result.message) {
                    this.showWarningMessage(result.message);
                } else {
                    if (result.gsetupSn) {
                        this.domain.currentSelectedRecord = result;
                    }
                    this.domain.currentSelectedRecord.clientModuleList.sort((a, b) => a.name.localeCompare(b.name));
                    this.domain.currentSelectedRecordOriginal = lodash.cloneDeep(this.domain.currentSelectedRecord);
                }
            });
    }

    setRecord(record) : void {
        this.domain.setCurrentSelected(record);
        this.domain.dispatchEvent('HISTORY_RECORD_CHANGED');
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = !transitionInfo.goingToState.includes('globalproductparameters') && this.domain.recordEdited;
                if (shouldPreventStateChange) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    if (!this.hasSavedAttachmentBars) {
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.navToTab(goingToState, goingToStateParams);
                        });
                    }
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