import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {
    TabInfo
} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {CustomerMasterDomain} from "./customerMaster.domain";
import {CustomerSitesRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerSitesRequestDTO.model";
import {map} from "rxjs/operators";
import {DOMAIN_EVENT_TYPES} from "src/sm_client/app/components/common/enums-angular";

export class CustomerMasterCommonController extends BaseComponentController {
    domain: CustomerMasterDomain;

    constructor(name: string, customerMasterDomain: CustomerMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, customerMasterDomain, tipSharedService, router);
        this.domain = customerMasterDomain;
        this.setAccess();
    }

    navToTab(tabName: string): void {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.router.navigate([this.navigationService.getRouteForState(tab.url)]);
        }
    }

    isFieldReadOnly(): boolean {
        return this.domain.isViewOnly() ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                        this.domain.currentSelectedRecord.RStatus == "I"
                )
            );
    }

    setAccess() : void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isRecordEdited(): boolean {
        return this.domain.newRecord || this.domain.recordEdited;
    }

    setRecord(record) : void {
        this.domain.currentSelectedRecord = record;
        this.loadCustomerSiteData(false);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    loadCustomerSiteData(onClick) : void {
        if (this.domain.currentSelectedRecord) {
            let params : CustomerSitesRequestDTO = {
                "customerNumber": this.domain.currentSelectedRecord.customerNumber,
                "RStatus":        this.domain.currentSelectedRecord.RStatus,
                "businessUnit":   this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getCustomerSites(params).pipe( map(response => response.body))
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.domain.selectedCustomerSiteData = data.customerSitesData;
                        this.domain.selectedCustomerPartRel = data.customerPartNumberRel;
                        if (onClick) {
                            if (this.userData.menuAccessMap.MDtsGCustGeneral964) {
                                this.navToTab("generalTab");
                            } else if (this.userData.menuAccessMap.MDtsGCustAddress964) {
                                this.navToTab("addressTab");
                            } else if (this.userData.menuAccessMap.MDtsGCustContact964) {
                                this.navToTab("contactTab");
                            } else if (this.userData.menuAccessMap.MDtsGCustPartRel964) {
                                this.navToTab("partNumberRelationTab");
                            } else {
                                this.navToTab("queryTab");
                            }
                        }
                        this.domain.dispatchEvent("SET_CURRENT_SCREEN");
                    }
                });
        } else {
            this.domain.selectedCustomerPartRel = null;
            this.domain.selectedCustomerSiteData = null;
        }
    }

    getAgencyCodeList() {
        return [
            { "id": "D" },
            { "id": "LB" },
            { "id": "LD" },
            { "id": "LH" },
            { "id": "0" },
            { "id": "1" },
            { "id": "2" },
            { "id": "3" },
            { "id": "4" },
            { "id": "5" },
            { "id": "6" },
            { "id": "7" },
            { "id": "8" },
            { "id": "9" }
        ];
    }

    isCurrentScreenViewOnly(accessType: string, menuAccesskey: string) : boolean {
        this.validateUnAuthorizedAccess(menuAccesskey, "NOT_AUTHORIZED");
        return this.isFieldReadOnly() || accessType != "E";
    }

}