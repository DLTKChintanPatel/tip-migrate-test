// LINT_TAG 2848A72DAF2E14F079E862208FF6855C3C6D2C806E3581D755AEAAEEAA8F6BAC
'use strict';

import { Component, Input } from "@angular/core";
import lodash from "lodash";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { ComplaintHandlingModuleService } from "./complaintHandlingModule.service";

export type chPwadminBooleanKeys = 'allowDocumentCreation' |
    'allowEarlyEditWclComments' |
    'allowFracasReporting' |
    'allowProcWc' |
    'allowProcWca' |
    'allowProcWcl' |
    'allowProcWe' |
    'allowReassignEmailCc' |
    'allowSubscribeAllLogin' |
    'allowSubscribeOwnLogin' |
    'alwApprGroupAdd' |
    'alwClearIfRvrs' |
    'alwEditWoRev' |
    'alwReassign' |
    'alwRvrsRvsCls' |
    'alwRvrsRvsOther' |
    'apprOverride' |
    'modSpecificMotd';

export interface chPwadminExtended extends Omit<ChPwadmin, chPwadminBooleanKeys> {
    allowDocumentCreation?: boolean | string;
    allowEarlyEditWclComments?: boolean | string;
    allowFracasReporting?: boolean | string;
    allowProcWc?: boolean | string;
    allowProcWca?: boolean | string;
    allowProcWcl?: boolean | string;
    allowProcWe?: boolean | string;
    allowReassignEmailCc?: boolean | string;
    allowSubscribeAllLogin?: boolean | string;
    allowSubscribeOwnLogin?: boolean | string;
    alwApprGroupAdd?: boolean | string;
    alwClearIfRvrs?: boolean | string;
    alwEditWoRev?: boolean | string;
    alwReassign?: boolean | string;
    alwRvrsRvsCls?: boolean | string;
    alwRvrsRvsOther?: boolean | string;
    apprOverride?: boolean | string;
    modSpecificMotd?: boolean | string;
}


@Component({
    selector: 'complaint-handling-module',
    templateUrl: './complaintHandlingModule.html'
})

export class ComplaintHandlingModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    complaintHandlingModuleService: ComplaintHandlingModuleService;
    complaintHandling: chPwadminExtended;

    constructor(angularDataService: AngularDataService,
        complaintHandlingModuleService: ComplaintHandlingModuleService) {
        this.name = 'complaintHandlingModule';
        this.dataService = angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }


    /*
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'complaintHandlingModule';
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
    }
    */

    processDataFromResponse(data) {
        data.chPwadmin.modSpecificMotd = data.chPwadmin.modSpecificMotd == 'T' ? true : false;
        data.chPwadmin.alwReassign = data.chPwadmin.alwReassign == 'T' ? true : false;
        data.chPwadmin.alwRvrsRvsOther = data.chPwadmin.alwRvrsRvsOther == 'T' ? true : false;
        data.chPwadmin.alwRvrsRvsCls = data.chPwadmin.alwRvrsRvsCls == 'T' ? true : false;
        data.chPwadmin.alwApprGroupAdd = data.chPwadmin.alwApprGroupAdd == 'T' ? true : false;
        data.chPwadmin.apprOverride = data.chPwadmin.apprOverride == 'T' ? true : false;
        data.chPwadmin.allowProcWc = data.chPwadmin.allowProcWc == 'T' ? true : false;
        data.chPwadmin.allowProcWe = data.chPwadmin.allowProcWe == 'T' ? true : false;
        data.chPwadmin.allowProcWca = data.chPwadmin.allowProcWca == 'T' ? true : false;
        data.chPwadmin.allowProcWcl = data.chPwadmin.allowProcWcl == 'T' ? true : false;
        data.chPwadmin.alwClearIfRvrs = data.chPwadmin.alwClearIfRvrs == 'T' ? true : false;
        data.chPwadmin.allowSubscribeOwnLogin = data.chPwadmin.allowSubscribeOwnLogin == 'T' ? true : false;
        data.chPwadmin.allowSubscribeAllLogin = data.chPwadmin.allowSubscribeAllLogin == 'T' ? true : false;
        data.chPwadmin.allowDocumentCreation = data.chPwadmin.allowDocumentCreation == 'T' ? true : false;
        data.chPwadmin.allowReassignEmailCc = data.chPwadmin.allowReassignEmailCc == 'T' ? true : false;
        data.chPwadmin.allowFracasReporting = data.chPwadmin.allowFracasReporting == 'T' ? true : false;
        data.chPwadmin.allowEarlyEditWclComments = data.chPwadmin.allowEarlyEditWclComments == 'T' ? true : false;
        data.chPwadmin.alwEditWoRev = data.chPwadmin.alwEditWoRev == 'T' ? true : false;
        return data;
    }

    processRequestForSave(complaintHandling) {
        complaintHandling.modSpecificMotd = complaintHandling.modSpecificMotd == true ? 'T' : 'F';
        complaintHandling.alwReassign = complaintHandling.alwReassign == true ? 'T' : 'F';
        complaintHandling.alwRvrsRvsOther = complaintHandling.alwRvrsRvsOther == true ? 'T' : 'F';
        complaintHandling.alwRvrsRvsCls = complaintHandling.alwRvrsRvsCls == true ? 'T' : 'F';
        complaintHandling.alwApprGroupAdd = complaintHandling.alwApprGroupAdd == true ? 'T' : 'F';
        complaintHandling.apprOverride = complaintHandling.apprOverride == true ? 'T' : 'F';
        complaintHandling.allowProcWc = complaintHandling.allowProcWc == true ? 'T' : 'F';
        complaintHandling.allowProcWe = complaintHandling.allowProcWe == true ? 'T' : 'F';
        complaintHandling.allowProcWca = complaintHandling.allowProcWca == true ? 'T' : 'F';
        complaintHandling.allowProcWcl = complaintHandling.allowProcWcl == true ? 'T' : 'F';
        complaintHandling.alwClearIfRvrs = complaintHandling.alwClearIfRvrs == true ? 'T' : 'F';
        complaintHandling.allowSubscribeOwnLogin = complaintHandling.allowSubscribeOwnLogin == true ? 'T' : 'F';
        complaintHandling.allowSubscribeAllLogin = complaintHandling.allowSubscribeAllLogin == true ? 'T' : 'F';
        complaintHandling.allowDocumentCreation = complaintHandling.allowDocumentCreation == true ? 'T' : 'F';
        complaintHandling.allowReassignEmailCc = complaintHandling.allowReassignEmailCc == true ? 'T' : 'F';
        complaintHandling.allowFracasReporting = complaintHandling.allowFracasReporting == true ? 'T' : 'F';
        complaintHandling.allowEarlyEditWclComments = complaintHandling.allowEarlyEditWclComments == true ? 'T' : 'F';
        complaintHandling.alwEditWoRev = complaintHandling.alwEditWoRev == true ? 'T' : 'F';
        if (!complaintHandling.securityGroup) complaintHandling.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!complaintHandling.businessUnit) complaintHandling.businessUnit = this.userData.businessUnit;
        return complaintHandling;
    }

    initializeData() {
        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.parentScope.domain.currentSelectedModule
        };

        /*
        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.chPwadmin = data.chPwadmin;
                data = this.processDataFromResponse(data);
                self.complaintHandling = data.chPwadmin;
                angular.element("#complaintHandlingModule").modal("show");
            }
        });
        */

        this.complaintHandlingModuleService.getModuleSetupDataForCH(params).subscribe(data => {
            if (data) {
                data = this.processDataFromResponse(data);
                this.complaintHandling = data.chPwadmin;
                showModal('#complaintHandlingModule');
            }
        });

    }

    performUpdate() {
        let requestcomplaintHandling = this.processRequestForSave(lodash.cloneDeep(this.complaintHandling));
        let params = {
            "chPwadmin": requestcomplaintHandling
        };

        /*
        this.dataService.saveOrUpdateComplaintHandlingModule(params).then(result => {
            let data = result.data;
            if (data && data.chPwadmin) {
                angular.element('#complaintHandlingModule').modal('hide');
            }
        });
        */

        this.complaintHandlingModuleService.saveOrUpdateComplaintHandlingModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal("#complaintHandlingModule");
                }
            });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.complaintHandling) {
            this.complaintHandling.allowSubscribeOwnLogin = this.complaintHandling.allowSubscribeAllLogin ? false
                : this.complaintHandling.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.complaintHandling) {
            this.complaintHandling.allowSubscribeAllLogin = this.complaintHandling.allowSubscribeOwnLogin ? false
                : this.complaintHandling.allowSubscribeAllLogin;
        }
    }

    openComplaintHandlingModule(param) {
        this.parentScope = param;
        this.initializeData();
    }
}
