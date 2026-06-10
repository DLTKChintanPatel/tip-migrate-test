import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChLetterTypeDomain } from "./chLetterType.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";

export class ChLetterTypeCommonController extends BaseComponentController {
    domain: ChLetterTypeDomain;
    checkBoxes: string[];
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, chLetterTypeDomain: ChLetterTypeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, chLetterTypeDomain, tipSharedService, router);
        this.domain = chLetterTypeDomain;
        this.checkBoxes = [
            'showAddress',
            'showReportedBy',
            'showCustomerName',
            'showSalutation',
            'showIncident',
            'showIntroduction',
            'showComplimentaryClose',
            'showAuthor',
            'showAuthorTitle',
            'showSignature',
            'showInvestigationSummary',
            'showClosing'
        ];
    }

    navToTab(tabName: string): Promise<boolean> {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            return this.navigate([tab.url]);
        }
        return Promise.resolve(false);
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    buttonValueChanged(data) {
        if(data.event) {
            this.domain.recordEdited = true;
        }
    }

    convertStringToBoolean(data) {
        this.checkBoxes.forEach(checkBox => {
            data[checkBox] = data[checkBox] == 'T' ? true : false;
        });
        return data;
    }

    cleanup(eventType, transitionInfo?) {
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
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