import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChLetterTypeDomain } from "./chLetterType.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import {SupplierCommAdminDomain} from "./supplierCommAdmin.domain";

export class SupplierCommAdminCommonController extends BaseComponentController {
    domain: SupplierCommAdminDomain;
    checkBoxes: string[];
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, supplierCommAdminDomain, tipSharedService);
        this.domain = supplierCommAdminDomain;
        this.setAccess();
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
        return this.domain.isScreenViewOnly() ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            this.domain.setScreenViewOnly(false);
        } else {
            this.domain.setScreenViewOnly(true);
        }
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent('RECORD_CHANGED');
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