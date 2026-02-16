'use strict';

import { Component, Input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqPwadmin } from "src/sm_client/app/common/dataservice/domain/apqPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { AdvProductQualityModuleService } from "./advProductQualityModule.service";

export type apqPwadminBooleanKeys = 'allowSubscribeOwnLogin' |
    'allowSubscribeAllLogin' |
    "modSpecificMotd" |
    "allowDocumentCreation" |
    "alwApprGroupAdd" |
    "apprOverride" |
    "alwReassign" |
    "alwRvrsRvsOther" |
    "alwRvrsRvsCls" |
    "allowProcNew" |
    "allowProcWp" |
    "allowProcWcl" |
    "allowSubscribeOwnLogin" |
    "allowSubscribeAllLogin" |
    "allowReassignEmailCc" |
    "allowPerformTaskApproval";

export interface apqPwadminExtended extends Omit<ApqPwadmin, apqPwadminBooleanKeys> {
    allowSubscribeOwnLogin?: boolean | string;
    allowSubscribeAllLogin?: boolean | string;
    modSpecificMotd?: boolean | string;
    allowDocumentCreation?: boolean | string;
    alwApprGroupAdd?: boolean | string;
    apprOverride?: boolean | string;
    alwReassign?: boolean | string;
    alwRvrsRvsOther?: boolean | string;
    alwRvrsRvsCls?: boolean | string;
    allowProcNew?: boolean | string;
    allowProcWp?: boolean | string;
    allowProcWcl?: boolean | string;
    allowReassignEmailCc?: boolean | string;
    allowPerformTaskApproval?: boolean | string;
}

@Component({
    selector: 'adv-product-quality-module',
    templateUrl: './advProductQualityModule.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ]
})
export class AdvProductQualityModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    angularDataService: AngularDataService;
    advProductQualityModuleService: AdvProductQualityModuleService;
    dataToConvert: string[];
    advProductQuality: apqPwadminExtended;

    constructor(advProductQualityModuleService: AdvProductQualityModuleService,
        angularDataService: AngularDataService) {
        this.name = 'advProductQualityModule';
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.advProductQualityModuleService = advProductQualityModuleService;
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
        this.dataToConvert = [
            "modSpecificMotd",
            "allowDocumentCreation",
            "alwApprGroupAdd",
            "apprOverride",
            "alwReassign",
            "alwRvrsRvsOther",
            "alwRvrsRvsCls",
            "allowProcNew",
            "allowProcWp",
            "allowProcWcl",
            "allowSubscribeOwnLogin",
            "allowSubscribeAllLogin",
            "allowReassignEmailCc",
            "allowPerformTaskApproval"
        ];
    }

    processDataFromResponse(data) {
        this.dataToConvert.forEach(x => data.apqPwadmin[x] = data.apqPwadmin[x] == "T");
        return data;
    }

    processRequestForSave(advProductQuality) {
        this.dataToConvert.forEach(x => advProductQuality[x] = advProductQuality[x] ? "T" : "F");       
        if (!advProductQuality.securityGroup) {
            this.advProductQuality.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!advProductQuality.businessUnit) {
            advProductQuality.businessUnit = this.userData.businessUnit;
        }
        return advProductQuality;
    }

    initializeData(): void {
        this.advProductQuality = {};
        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.parentScope.domain.currentSelectedModule
        };
        this.advProductQualityModuleService.getModuleSetupData(params).subscribe(data => {
            if (data) {
                data = this.processDataFromResponse(data);
                this.advProductQuality = data.apqPwadmin;
                showModal('#advProductQualityModule');
            }
        });
    }

    performUpdate(): void {
        let params = {
            "apqPwadmin": this.processRequestForSave(lodash.cloneDeep(this.advProductQuality))
        };
        this.advProductQualityModuleService.saveOrUpdateAdvProductQualityModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal("#advProductQualityModule");
                }
            });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.advProductQuality) {
            this.advProductQuality.allowSubscribeOwnLogin = this.advProductQuality.allowSubscribeAllLogin ? false : this.advProductQuality.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.advProductQuality) {
            this.advProductQuality.allowSubscribeAllLogin = this.advProductQuality.allowSubscribeOwnLogin ? false : this.advProductQuality.allowSubscribeAllLogin;
        }
    }

    openAdvProductQualityModule(param) {
        this.parentScope = param;
        this.initializeData();
    }
}

