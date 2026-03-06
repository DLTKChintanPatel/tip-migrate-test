import { Router } from '@angular/router';
import { computed } from '@angular/core';
import BaseComponentController from "../../../../baseComponent.controller";
import { NavigationService } from '../../../../../services/navigation.service';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {RskProcessReportTypeDomain} from "./rskProcessReportType.domain";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {map} from "rxjs/operators";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

export class RskProcessReportTypeCommonController extends BaseComponentController {
    constructor(
        name: string,
        readonly angularDataService: AngularDataService,
        readonly domain: RskProcessReportTypeDomain,
        readonly navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super(name, angularDataService, navigationService, domain, tipSharedService, router);
    }

    // Computed signal for derived state
    readonly isFieldReadOnly = computed(() => {
        const viewOnly = this.domain.viewOnly();
        const newRecord = this.domain.newRecord();
        const currentSelectedRecord = this.domain.currentSelectedRecord();
        return viewOnly || (!newRecord && currentSelectedRecord?.businessUnit != this.userData.businessUnit);
    });

    setAccess() {
        this.validateUnAuthorizedAccess("RSKfrmRskProcessReportType1124", "NOT_AUTHORIZED");
        const viewOnly = this.userData.menuAccessMap.RSKfrmRskProcessReportType1124?.accessType != "E";
        this.domain.setViewOnly(viewOnly);
    }

    setRecord(record) {
        this.domain.setCurrentSelectedRecord(record);
        const clonedRecord = structuredClone(record);
        this.domain.setRecord(clonedRecord);
        const domainRecord = this.domain.getRecord();
        if(isObjectNullOrEmpty(domainRecord)) {
            const newRecord = this.domain.getNewRecord(this.userData.businessUnit);
            newRecord.businessUnit = "";
            this.domain.setRecord(newRecord);
        }
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    navToListTab() {
        this.navigate(['/app/rskprocessreporttype/rskprocessreporttypelist']);
    }

    navToGeneralTab() {
        this.navigate(['/app/rskprocessreporttype/rskprocessreporttypegeneral']);
    }

    navToIntroductionTab() {
        this.navigate(['/app/rskprocessreporttype/rskprocessreporttypeintroduction']);
    }

    navToBodyAndClosingTab() {
        this.navigate(['/app/rskprocessreporttype/rskprocessreporttypebodyandclosing']);
    }

    loadRskProcessReportTypeMemoText(memoType, mtsn) {
        const record = this.domain.getRecord();
        let rskProcessReportTypeIntroRequestDto = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": record.businessUnit
        };
        if (rskProcessReportTypeIntroRequestDto.mtsn != null && rskProcessReportTypeIntroRequestDto.mtsn != 0) {
            this.tipSharedService.angularDataService.getMemoText( rskProcessReportTypeIntroRequestDto ).
                pipe(map(response => response.body))
                .subscribe( data => {
                if (data.message) {
                    super.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateMemo(memoType, data.memoHtml);
                }
            });
        } else {
            this.updateMemo(memoType, '');
        }
    }

    updateMemo(memoType, memoText) {
        switch (memoType) {
            case "introText":
                this.domain.record.update(r => ({
                    ...r,
                    introTextUpdated: false,
                    introText: memoText
                }));
                break;
            case "headerText":
                this.domain.record.update(r => ({
                    ...r,
                    pageHeaderTextUpdated: false,
                    pageHeaderText: memoText
                }));
                break;
            case "closeText":
                this.domain.record.update(r => ({
                    ...r,
                    closeTextUpdated: false,
                    closeText: memoText
                }));
                break;
            case "footerText":
                this.domain.record.update(r => ({
                    ...r,
                    pageFooterTextUpdated: false,
                    pageFooterText: memoText
                }));
                break;
            default:
                break;
        }
    }

    cleanup(eventType, transitionInfo?) {
        switch (eventType) {
            case "stateChange": {
                super.cleanup()
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo.leavingState, transitionInfo.goingToState);
                if (shouldPreventStateChange) {
                    super.showMessageBox("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            }
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    checkShouldPreventStateChange(leavingState, goingToState) {
        let shouldPreventStateChange = false;
        let allowedState = [
            '/app/rskprocessreporttype/rskprocessreporttypeintroduction',
            '/app/rskprocessreporttype/rskprocessreporttypegeneral',
            '/app/rskprocessreporttype/rskprocessreporttypebodyandclosing'
        ];
        if (allowedState.includes(leavingState)) {
            shouldPreventStateChange = this.domain.recordEdited() && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }
}