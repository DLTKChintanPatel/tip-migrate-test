// LINT_TAG B2A8C8CCC2C5DCD064E34DA47787A6887CCB23F042D2957EBFB579F4EF682F03
'use strict';

import { Component, Input } from "@angular/core";
import lodash from "lodash";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DmPwadmin } from "src/sm_client/app/common/dataservice/domain/dmPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { DocumentManagementModuleService } from "./documentManagementModule.service";

export type dmPwadminBooleanKeys = 'allowChkinChkout' |
    'allowDocumentCreation' |
    'allowMarkObs' |
    'allowReassignEmailCc' |
    'allowSubscribeAllLogin' |
    'allowSubscribeOwnLogin' |
    'allowUndochkout' |
    'alwApprGroupAdd' |
    'alwClearIfRvrs' |
    'alwEditWoRev' |
    'alwObsoleteDocPrint' |
    'alwProcessRptPrint' |
    'alwReassign' |
    'alwRvrsRvsCls' |
    'alwRvrsRvsOther' |
    'alwSupersededDocPrint' |
    'apprOverride' |
    'modSpecificMotd';

export interface dmPwadminExtended extends Omit<DmPwadmin, dmPwadminBooleanKeys> {
    allowChkinChkout?: boolean | string;
    allowDocumentCreation?: boolean | string;
    allowMarkObs?: boolean | string;
    allowReassignEmailCc?: boolean | string;
    allowSubscribeAllLogin?: boolean | string;
    allowSubscribeOwnLogin?: boolean | string;
    allowUndochkout?: boolean | string;
    alwApprGroupAdd?: boolean | string;
    alwClearIfRvrs?: boolean | string;
    alwEditWoRev?: boolean | string;
    alwObsoleteDocPrint?: boolean | string;
    alwProcessRptPrint?: boolean | string;
    alwReassign?: boolean | string;
    alwRvrsRvsCls?: boolean | string;
    alwRvrsRvsOther?: boolean | string;
    alwSupersededDocPrint?: boolean | string;
    apprOverride?: boolean | string;
    modSpecificMotd?: boolean | string;
}

@Component({
    selector: 'document-management-module',
    templateUrl: './documentManagementModule.html'
})

export class DocumentManagementModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    documentManagementModuleService: DocumentManagementModuleService;
    dataToConvert: string[];
    documentManagement: dmPwadminExtended;

    constructor(documentManagementModuleService: DocumentManagementModuleService,
        angularDataService: AngularDataService) {
        this.name = 'documentManagementModule';
        this.dataService = angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.documentManagementModuleService = documentManagementModuleService;

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }

    }

    /*
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'documentManagementModule';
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
        data.dmPwadmin.alwReassign = data.dmPwadmin.alwReassign == 'T' ? true : false;
        data.dmPwadmin.modSpecificMotd = data.dmPwadmin.modSpecificMotd == 'T' ? true : false;
        data.dmPwadmin.allowDocumentCreation = data.dmPwadmin.allowDocumentCreation == 'T' ? true : false;
        data.dmPwadmin.allowChkinChkout = data.dmPwadmin.allowChkinChkout == 'T' ? true : false;
        data.dmPwadmin.allowUndochkout = data.dmPwadmin.allowUndochkout == 'T' ? true : false;
        data.dmPwadmin.allowMarkObs = data.dmPwadmin.allowMarkObs == 'T' ? true : false;
        data.dmPwadmin.apprOverride = data.dmPwadmin.apprOverride == 'T' ? true : false;
        data.dmPwadmin.alwApprGroupAdd = data.dmPwadmin.alwApprGroupAdd == 'T' ? true : false;
        data.dmPwadmin.alwRvrsRvsOther = data.dmPwadmin.alwRvrsRvsOther == 'T' ? true : false;
        data.dmPwadmin.alwRvrsRvsCls = data.dmPwadmin.alwRvrsRvsCls == 'T' ? true : false;
        data.dmPwadmin.alwClearIfRvrs = data.dmPwadmin.alwClearIfRvrs == 'T' ? true : false;
        data.dmPwadmin.allowReassignEmailCc = data.dmPwadmin.allowReassignEmailCc == 'T' ? true : false;
        data.dmPwadmin.allowSubscribeOwnLogin = data.dmPwadmin.allowSubscribeOwnLogin == 'T' ? true : false;
        data.dmPwadmin.allowSubscribeAllLogin = data.dmPwadmin.allowSubscribeAllLogin == 'T' ? true : false;
        data.dmPwadmin.alwEditWoRev = data.dmPwadmin.alwEditWoRev == 'T' ? true : false;
        data.dmPwadmin.alwProcessRptPrint = data.dmPwadmin.alwProcessRptPrint == 'T' ? true : false;
        data.dmPwadmin.alwObsoleteDocPrint = data.dmPwadmin.alwObsoleteDocPrint == 'T' ? true : false;
        data.dmPwadmin.alwSupersededDocPrint = data.dmPwadmin.alwSupersededDocPrint == 'T' ? true : false;

        return data;
    }

    processRequestForSave(documentManagement) {
        documentManagement.alwReassign = documentManagement.alwReassign == true ? 'T' : 'F';
        documentManagement.modSpecificMotd = documentManagement.modSpecificMotd == true ? 'T' : 'F';
        documentManagement.allowDocumentCreation = documentManagement.allowDocumentCreation == true ? 'T' : 'F';
        documentManagement.allowChkinChkout = documentManagement.allowChkinChkout == true ? 'T' : 'F';
        documentManagement.allowUndochkout = documentManagement.allowUndochkout == true ? 'T' : 'F';
        documentManagement.allowMarkObs = documentManagement.allowMarkObs == true ? 'T' : 'F';
        documentManagement.apprOverride = documentManagement.apprOverride == true ? 'T' : 'F';
        documentManagement.alwApprGroupAdd = documentManagement.alwApprGroupAdd == true ? 'T' : 'F';
        documentManagement.alwRvrsRvsOther = documentManagement.alwRvrsRvsOther == true ? 'T' : 'F';
        documentManagement.alwRvrsRvsCls = documentManagement.alwRvrsRvsCls == true ? 'T' : 'F';
        documentManagement.alwClearIfRvrs = documentManagement.alwClearIfRvrs == true ? 'T' : 'F';
        documentManagement.allowReassignEmailCc = documentManagement.allowReassignEmailCc == true ? 'T' : 'F';
        documentManagement.allowSubscribeOwnLogin = documentManagement.allowSubscribeOwnLogin == true ? 'T' : 'F';
        documentManagement.allowSubscribeAllLogin = documentManagement.allowSubscribeAllLogin == true ? 'T' : 'F';
        documentManagement.alwEditWoRev = documentManagement.alwEditWoRev == true ? 'T' : 'F';
        documentManagement.alwProcessRptPrint = documentManagement.alwProcessRptPrint == true ? 'T' : 'F';
        documentManagement.alwObsoleteDocPrint = documentManagement.alwObsoleteDocPrint == true ? 'T' : 'F';
        documentManagement.alwSupersededDocPrint = documentManagement.alwSupersededDocPrint == true ? 'T' : 'F';
        if (!documentManagement.securityGroup) documentManagement.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!documentManagement.businessUnit) documentManagement.businessUnit = this.userData.businessUnit;
        return documentManagement;
    }

    allowSubscribeAllLoginUpdated() {
        if (this.documentManagement) {
            this.documentManagement.allowSubscribeOwnLogin = this.documentManagement.allowSubscribeAllLogin ? false : this.documentManagement.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.documentManagement) {
            this.documentManagement.allowSubscribeAllLogin = this.documentManagement.allowSubscribeOwnLogin ? false : this.documentManagement.allowSubscribeAllLogin;
        }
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
                data.dmPwadmin = data.dmPwadmin;
                data = this.processDataFromResponse(data);
                self.documentManagement = data.dmPwadmin;
                angular.element("#documentManagementModule").modal("show");
            }
        });
        */

        this.documentManagementModuleService.getModuleSetupDataForDM(params).subscribe(data => {
            if (data) {
                data.dmPwadmin = data.dmPwadmin;
                data = this.processDataFromResponse(data);
                this.documentManagement = data.dmPwadmin;
                //angular.element("#documentManagementModule").modal("show");
                showModal('#documentManagementModule');
            }
        });

    }

    performUpdate() {
        let requestdocumentManagement = this.processRequestForSave(lodash.cloneDeep(this.documentManagement));
        let params = {
            "dmPwadmin": requestdocumentManagement
        };

        /*
        this.dataService.saveOrUpdateDocumentManagementModule(params).then(result => {
            let data = result.data;
            if (data && data.dmPwadmin) {
                angular.element('#documentManagementModule').modal('hide');
            }
        });
        */

        this.documentManagementModuleService.saveOrUpdateDocumentManagementModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal("#documentManagementModule");
                }
            });


    }

    openDocumentManagementModule(param) {
        this.parentScope = param;
        this.initializeData();
    }

}



