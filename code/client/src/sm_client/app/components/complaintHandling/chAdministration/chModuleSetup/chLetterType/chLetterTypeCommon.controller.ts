import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../../../baseComponent.controller";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { ChLetterTypeDomain } from "./chLetterType.domain";
import { TabInfo } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { triStateCheckBoxToggled } from "../../../../../utils/dxUtils/dxCheckboxUtils";

export class ChLetterTypeCommonController extends BaseComponentController {
    domain: ChLetterTypeDomain;
    checkBoxes: string[];
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, chLetterTypeDomain: ChLetterTypeDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, chLetterTypeDomain, tipSharedService);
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

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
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
    
}