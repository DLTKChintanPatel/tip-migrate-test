// LINT_TAG EBBC9709F8C9A6606BF1CD4258116858CA6704934C4EA6E01B2AF80302860396
'use strict';

import { Component, Input } from "@angular/core";
import lodash from "lodash";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CaPwadmin } from "src/sm_client/app/common/dataservice/domain/caPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { CorrectiveActionModuleService } from "./correctiveActionModule.service";

export type caPwadminBooleanKeys = 'allowDocumentCreation' |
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

export interface caPwadminEXtended extends Omit<CaPwadmin, caPwadminBooleanKeys> {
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
    selector: 'corrective-action-module',
    templateUrl: './correctiveActionModule.html'
})


export class CorrectiveActionModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    correctiveActionModuleService: CorrectiveActionModuleService;
    correctiveAction: caPwadminEXtended;

    constructor(correctiveActionModuleService: CorrectiveActionModuleService,
        angularDataService: AngularDataService
    ) {
        this.name = 'correctiveActionModule';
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
        this.name = 'correctiveActionModule';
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
        data.caPwadmin.apprOverride = data.caPwadmin.apprOverride == 'T' ? true : false;
        data.caPwadmin.alwReassign = data.caPwadmin.alwReassign == 'T' ? true : false;
        data.caPwadmin.alwEditWoRev = data.caPwadmin.alwEditWoRev == 'T' ? true : false;
        data.caPwadmin.modSpecificMotd = data.caPwadmin.modSpecificMotd == 'T' ? true : false;
        data.caPwadmin.alwApprGroupAdd = data.caPwadmin.alwApprGroupAdd == 'T' ? true : false;
        data.caPwadmin.alwRvrsRvsOther = data.caPwadmin.alwRvrsRvsOther == 'T' ? true : false;
        data.caPwadmin.alwRvrsRvsCls = data.caPwadmin.alwRvrsRvsCls == 'T' ? true : false;
        data.caPwadmin.alwClearIfRvrs = data.caPwadmin.alwClearIfRvrs == 'T' ? true : false;
        data.caPwadmin.alwEditTaskPlanFlw = data.caPwadmin.alwEditTaskPlanFlw == 'T' ? true : false;
        data.caPwadmin.allowProcWfl = data.caPwadmin.allowProcWfl == 'T' ? true : false;
        data.caPwadmin.allowProcWcl = data.caPwadmin.allowProcWcl == 'T' ? true : false;
        data.caPwadmin.allowSubscribeOwnLogin = data.caPwadmin.allowSubscribeOwnLogin == 'T' ? true : false;
        data.caPwadmin.allowSubscribeAllLogin = data.caPwadmin.allowSubscribeAllLogin == 'T' ? true : false;
        data.caPwadmin.allowDocumentCreation = data.caPwadmin.allowDocumentCreation == 'T' ? true : false;
        data.caPwadmin.allowReassignEmailCc = data.caPwadmin.allowReassignEmailCc == 'T' ? true : false;
        data.caPwadmin.allowProcNew = data.caPwadmin.allowProcNew == 'T' ? true : false;
        data.caPwadmin.allowProcWca = data.caPwadmin.allowProcWca == 'T' ? true : false;
        data.caPwadmin.allowFracasReporting = data.caPwadmin.allowFracasReporting == 'T' ? true : false;
        data.caPwadmin.allowMassEmail = data.caPwadmin.allowMassEmail == 'T' ? true : false;
        data.caPwadmin.alwProcessRptPrint = data.caPwadmin.alwProcessRptPrint == 'T' ? true : false;
        data.caPwadmin.alwProcessGridExport = data.caPwadmin.alwProcessGridExport == 'T' ? true : false;
        data.caPwadmin.allowFullAccessDiscrep = data.caPwadmin.allowFullAccessDiscrep == 'T' ? true : false;
        data.caPwadmin.allowDateContainEdit = data.caPwadmin.allowDateContainEdit == 'T' ? true : false;
        data.caPwadmin.allowEditTaskPlanReq = data.caPwadmin.allowEditTaskPlanReq == 'T' ? true : false;
        data.caPwadmin.allowEarlyEditWclComments = data.caPwadmin.allowEarlyEditWclComments == 'T' ? true : false;
        data.caPwadmin.allowFirstPassYield = data.caPwadmin.allowFirstPassYield == 'T' ? true : false;
        data.caPwadmin.allowEditCaAssocDocs = data.caPwadmin.allowEditCaAssocDocs == 'T' ? true : false;
        data.caPwadmin.allowMassComments = data.caPwadmin.allowMassComments == 'T' ? true : false;
        data.caPwadmin.allowTaskPlanSequence = data.caPwadmin.allowTaskPlanSequence == 'T' ? true : false;
        data.caPwadmin.allowEditRiskAssessment = data.caPwadmin.allowEditRiskAssessment == 'T' ? true : false;
        data.caPwadmin.alwEditWoRevCls = data.caPwadmin.alwEditWoRevCls == 'T' ? true : false;
        data.caPwadmin.allowTaskPlanWca = data.caPwadmin.allowTaskPlanWca == 'T' ? true : false;
        data.caPwadmin.allowDateResponseEdit = data.caPwadmin.allowDateResponseEdit == 'T' ? true : false;
        data.caPwadmin.allowDateExtendedEdit = data.caPwadmin.allowDateExtendedEdit == 'T' ? true : false;
        data.caPwadmin.allowDateActionEdit = data.caPwadmin.allowDateActionEdit == 'T' ? true : false;

        return data;
    }

    processRequestForSave(correctiveAction) {
        correctiveAction.apprOverride = correctiveAction.apprOverride == true ? 'T' : 'F';
        correctiveAction.alwReassign = correctiveAction.alwReassign == true ? 'T' : 'F';
        correctiveAction.alwEditWoRev = correctiveAction.alwEditWoRev == true ? 'T' : 'F';
        correctiveAction.modSpecificMotd = correctiveAction.modSpecificMotd == true ? 'T' : 'F';
        correctiveAction.alwApprGroupAdd = correctiveAction.alwApprGroupAdd == true ? 'T' : 'F';
        correctiveAction.alwRvrsRvsOther = correctiveAction.alwRvrsRvsOther == true ? 'T' : 'F';
        correctiveAction.alwRvrsRvsCls = correctiveAction.alwRvrsRvsCls == true ? 'T' : 'F';
        correctiveAction.alwClearIfRvrs = correctiveAction.alwClearIfRvrs == true ? 'T' : 'F';
        correctiveAction.alwEditTaskPlanFlw = correctiveAction.alwEditTaskPlanFlw == true ? 'T' : 'F';
        correctiveAction.allowProcWfl = correctiveAction.allowProcWfl == true ? 'T' : 'F';
        correctiveAction.allowProcWcl = correctiveAction.allowProcWcl == true ? 'T' : 'F';
        correctiveAction.allowSubscribeOwnLogin = correctiveAction.allowSubscribeOwnLogin == true ? 'T' : 'F';
        correctiveAction.allowSubscribeAllLogin = correctiveAction.allowSubscribeAllLogin == true ? 'T' : 'F';
        correctiveAction.allowDocumentCreation = correctiveAction.allowDocumentCreation == true ? 'T' : 'F';
        correctiveAction.allowReassignEmailCc = correctiveAction.allowReassignEmailCc == true ? 'T' : 'F';
        correctiveAction.allowProcNew = correctiveAction.allowProcNew == true ? 'T' : 'F';
        correctiveAction.allowProcWca = correctiveAction.allowProcWca == true ? 'T' : 'F';
        correctiveAction.allowFracasReporting = correctiveAction.allowFracasReporting == true ? 'T' : 'F';
        correctiveAction.allowMassEmail = correctiveAction.allowMassEmail == true ? 'T' : 'F';
        correctiveAction.alwProcessRptPrint = correctiveAction.alwProcessRptPrint == true ? 'T' : 'F';
        correctiveAction.alwProcessGridExport = correctiveAction.alwProcessGridExport == true ? 'T' : 'F';
        correctiveAction.allowFullAccessDiscrep = correctiveAction.allowFullAccessDiscrep == true ? 'T' : 'F';
        correctiveAction.allowDateContainEdit = correctiveAction.allowDateContainEdit == true ? 'T' : 'F';
        correctiveAction.allowEditTaskPlanReq = correctiveAction.allowEditTaskPlanReq == true ? 'T' : 'F';
        correctiveAction.allowEarlyEditWclComments = correctiveAction.allowEarlyEditWclComments == true ? 'T' : 'F';
        correctiveAction.allowFirstPassYield = correctiveAction.allowFirstPassYield == true ? 'T' : 'F';
        correctiveAction.allowEditCaAssocDocs = correctiveAction.allowEditCaAssocDocs == true ? 'T' : 'F';
        correctiveAction.allowMassComments = correctiveAction.allowMassComments == true ? 'T' : 'F';
        correctiveAction.allowTaskPlanSequence = correctiveAction.allowTaskPlanSequence == true ? 'T' : 'F';
        correctiveAction.allowEditRiskAssessment = correctiveAction.allowEditRiskAssessment == true ? 'T' : 'F';
        correctiveAction.alwEditWoRevCls = correctiveAction.alwEditWoRevCls == true ? 'T' : 'F';
        correctiveAction.allowTaskPlanWca = correctiveAction.allowTaskPlanWca == true ? 'T' : 'F';
        correctiveAction.allowDateResponseEdit = correctiveAction.allowDateResponseEdit == true ? 'T' : 'F';
        correctiveAction.allowDateExtendedEdit = correctiveAction.allowDateExtendedEdit == true ? 'T' : 'F';
        correctiveAction.allowDateActionEdit = correctiveAction.allowDateActionEdit == true ? 'T' : 'F';
        if (!correctiveAction.securityGroup) correctiveAction.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!correctiveAction.businessUnit) correctiveAction.businessUnit = this.userData.businessUnit;
        return correctiveAction;
    }

    initializeData() {

        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.parentScope.domain.currentSelectedModule
        };

        //console.log(params);

        /*
        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.caPwadmin = data.caPwadmin;
                data = this.processDataFromResponse(data);
                self.correctiveAction = data.caPwadmin;
                angular.element("#correctiveActionModule").modal("show");
            }
        });
        */

        this.correctiveActionModuleService.getModuleSetupDataForCA(params).subscribe(data => {
            console.log(params);
            console.log(data);
            if (data) {
                //data.caPwadmin = data.caPwadmin;
                data = this.processDataFromResponse(data);
                this.correctiveAction = data.caPwadmin;
                //angular.element("#correctiveActionModule").modal("show");
                showModal("#correctiveActionModule");
            }
        });

    }

    performUpdate() {
        let requestcorrectiveAction = this.processRequestForSave(lodash.cloneDeep(this.correctiveAction));
        let params = {
            "caPwadmin": requestcorrectiveAction
        };

        /*

        this.dataService.saveOrUpdateCorrectiveActionModule(params).then(result => {
            let data = result.data;
            if (data && data.caPwadmin) {
                angular.element('#correctiveActionModule').modal('hide');
            }
        });
        */

        this.correctiveActionModuleService.saveOrUpdateCorrectiveActionModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal("#correctiveActionModule");
                }
            });
    }


    allowSubscribeAllLoginUpdated() {
        if (this.correctiveAction) {
            this.correctiveAction.allowSubscribeOwnLogin = this.correctiveAction.allowSubscribeAllLogin ? false : this.correctiveAction.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.correctiveAction) {
            this.correctiveAction.allowSubscribeAllLogin = this.correctiveAction.allowSubscribeOwnLogin ? false : this.correctiveAction.allowSubscribeAllLogin;
        }
    }

    openCorrectiveActionModule(param) {
        this.parentScope = param;
        this.initializeData();
    }
}



