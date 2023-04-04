// LINT_TAG 97F7E9CA19C24A663F1866E38BAF52C6B8BD28274A4FB49BD19D0171EDE9172C
'use strict';

import { Component, Input } from "@angular/core";
import lodash from "lodash";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FmePwadmin } from "src/sm_client/app/common/dataservice/domain/fmePwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { FailureModeEffectsModuleService } from "./failureModeEffectsModule.service";

export type fmePwadminBooleanKeys = "modSpecificMotd" |
    "allowDocumentCreation" |
    "allowCaDocumentCreation" |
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
    "alwOverrideCaReq";

export interface fmePwadminExtended extends Omit<FmePwadmin, fmePwadminBooleanKeys> {
    modSpecificMotd?: boolean | string;
    allowDocumentCreation?: boolean | string;
    allowCaDocumentCreation?: boolean | string;
    alwApprGroupAdd?: boolean | string;
    apprOverride?: boolean | string;
    alwReassign?: boolean | string;
    alwRvrsRvsOther?: boolean | string;
    alwRvrsRvsCls?: boolean | string;
    allowProcNew?: boolean | string;
    allowProcWp?: boolean | string;
    allowProcWcl?: boolean | string;
    allowSubscribeOwnLogin?: boolean | string;
    allowSubscribeAllLogin?: boolean | string;
    allowReassignEmailCc?: boolean | string;
    alwOverrideCaReq?: boolean | string;
}

@Component({
    selector: 'failure-mode-effects-module',
    templateUrl: './failureModeEffectsModule.html'
})

export class FailureModeEffectsModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    failureModeEffectsModuleService: FailureModeEffectsModuleService;
    dataToConvert: string[];
    failureModeEffects: fmePwadminExtended;


    constructor(angulearDataService: AngularDataService,
        failureModeEffectsModuleService: FailureModeEffectsModuleService) {
        this.name = 'failureModeEffectsModule';
        this.dataService = angulearDataService;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.failureModeEffectsModuleService = failureModeEffectsModuleService;

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }

        this.dataToConvert = [
            "modSpecificMotd",
            "allowDocumentCreation",
            "allowCaDocumentCreation",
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
            "alwOverrideCaReq"
        ];
    }

    /*
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'failureModeEffectsModule';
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
            "allowCaDocumentCreation",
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
            "alwOverrideCaReq"
        ];
    }
    */

    processDataFromResponse(data) {
        this.dataToConvert.forEach(x => {
            if (data.fmePwadmin[x]) {
                data.fmePwadmin[x] = data.fmePwadmin[x] == "T";
            }
        });
        return data;
    }

    processRequestForSave(failureModeEffects) {
        this.dataToConvert.forEach(x => failureModeEffects[x] = failureModeEffects[x] ? "T" : "F");
        if (!failureModeEffects.securityGroup) {
            failureModeEffects.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!failureModeEffects.businessUnit) {
            failureModeEffects.businessUnit = this.userData.businessUnit;
        }
        return failureModeEffects;
    }

    initializeData() {
        this.failureModeEffects = {};
        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.parentScope.domain.currentSelectedModule
        };
        /*
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data && data.fmePwadmin) {
                data = this.processDataFromResponse(data);
                this.failureModeEffects = data.fmePwadmin;
            }
            angular.element("#failureModeEffectsModule").modal("show");
        });
        */
        this.failureModeEffectsModuleService.getModuleSetupDataForFME(params).subscribe(data => {
            if (data) {
                if (data) {
                    data = this.processDataFromResponse(data);
                    this.failureModeEffects = data.fmePwadmin;
                }
                //angular.element("#failureModeEffectsModule").modal("show");
                showModal("#failureModeEffectsModule");
            }
        });
    }

    performUpdate() {
        let params = {
            "fmePwadmin": this.processRequestForSave(lodash.cloneDeep(this.failureModeEffects))
        };
        /*
        this.dataService.saveOrUpdateFailureModeEffectsModule(params).then(result => {
            let data = result.data;
            if (data && data.fmePwadmin) {
                angular.element('#failureModeEffectsModule').modal('hide');
            }
        });
        */

        this.failureModeEffectsModuleService.saveOrUpdateFailureModeEffectsModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal("#failureModeEffectsModule");
                }
            });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.failureModeEffects) {
            this.failureModeEffects.allowSubscribeOwnLogin = this.failureModeEffects.allowSubscribeAllLogin ? false : this.failureModeEffects.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.failureModeEffects) {
            this.failureModeEffects.allowSubscribeAllLogin = this.failureModeEffects.allowSubscribeOwnLogin ? false : this.failureModeEffects.allowSubscribeAllLogin;
        }
    }

    openFailureModeEffectsModule(params) {
        this.parentScope = params;
        this.initializeData();
    }
}




