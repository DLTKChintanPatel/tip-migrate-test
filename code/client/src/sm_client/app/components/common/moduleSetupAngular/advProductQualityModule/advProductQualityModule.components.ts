// LINT_TAG 64B41671974DAF706FB80502E00C85035CB222C17F7816321CC949F69321CF6B
'use strict';

import { Component, Input } from "@angular/core";
import lodash from "lodash";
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
    templateUrl: './advProductQualityModule.html'
})

export class AdvProductQualityModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    advProductQualityModuleService: AdvProductQualityModuleService;
    dataToConvert: string[];
    advProductQuality: apqPwadminExtended;

    constructor(advProductQualityModuleService: AdvProductQualityModuleService,
        angularDataService: AngularDataService
    ) {
        this.name = 'advProductQualityModule';
        this.dataService = angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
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

    /*
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'advProductQualityModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        currentScope = this;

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
    */

    processDataFromResponse(data) {
        this.dataToConvert.forEach(x => data.apqPwadmin[x] = data.apqPwadmin[x] == "T");
        /*
        for(var element of this.dataToConvert){
            if(data.apqPwadmin[element] == "T") {
                data.apqPwadmin[element] = true;
            }else{
                data.apqPwadmin[element] = false;
            }
        }
        */
        return data;
    }

    processRequestForSave(advProductQuality) {
        this.dataToConvert.forEach(x => advProductQuality[x] = advProductQuality[x] ? "T" : "F");
        /*
        for(var element of this.dataToConvert){
            advProductQuality[element] = advProductQuality[element] == "T" ;
        }
        */
        if (!advProductQuality.securityGroup) {
            // todo: check this.domain 
            // advProductQuality.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
            this.advProductQuality.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!advProductQuality.businessUnit) {
            advProductQuality.businessUnit = this.userData.businessUnit;
        }
        return advProductQuality;
    }

    initializeData() {
        this.advProductQuality = {};
        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            //"moduleType": this.parentScope.domain.currentSelectedModule
            "moduleType": "APQ"
        };

        /*
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data = this.processDataFromResponse(data);
                this.advProductQuality = data.apqPwadmin;
                angular.element("#advProductQualityModule").modal("show");
            }
        });
        */

        this.advProductQualityModuleService.getModuleSetupData(params).subscribe(data => {
            if (data) {
                data = this.processDataFromResponse(data);
                //this.advProductQuality = data["apqPwadmin"];
                this.advProductQuality = data.apqPwadmin;
                showModal('#advProductQualityModule');
            }
        });
    }

    performUpdate() {
        let params = {
            "apqPwadmin": this.processRequestForSave(lodash.cloneDeep(this.advProductQuality))
        };

        /*
        this.dataService.saveOrUpdateAdvProductQualityModule(params).then(result => {
            let data = result.data;
            if (data && data.apqPwadmin) {
                angular.element('#advProductQualityModule').modal('hide');
            }
        });
        */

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



