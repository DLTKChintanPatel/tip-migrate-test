// LINT_TAG 69252A926D805E1FB2516004AA93125DE884403BC5FF463741E574EDA74A6E37
'use strict';

import { Component, Input } from '@angular/core';
import $log from 'hlog';
import lodash from "lodash";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../enums-angular';
import { NonConformanceModuleService } from './nonConformanceModule.service';

export type ncPwadminBooleanKeys = 'allowCompleteBesidesAssign' |
    'allowConfigUpdate' |
    'allowCopyNc' |
    'allowDocumentCreation' |
    'allowEarlyEditWcaComments' |
    'allowEarlyEditWclComments' |
    'allowEditAssignedTo' |
    'allowEditDescTaskPlan' |
    'allowEditDescTaskPlanTemp' |
    'allowEditInvestigation' |
    'allowEditInvestigation;' |
    'allowEditKeyData' |
    'allowEditKeyTaskData' |
    'allowEditTaskPlanReq' |
    'allowFracasReporting' |
    'allowLinkIpToNc' |
    'allowMaintainPriority' |
    'allowMarkDispActionComp' |
    'allowMarkDispInspectComp' |
    'allowMarkInspectComplete' |
    'allowMarkTaskComplete' |
    'allowMassComments' |
    'allowMassEmail' |
    'allowMassProcess' |
    'allowMassReverse' |
    'allowMultipleNc' |
    'allowPhysicalAccountProcess' |
    'allowProcDis' |
    'allowProcPre' |
    'allowProcWca' |
    'allowProcWcl' |
    'allowReassignEmailCc' |
    'allowRemoveTaskComplete' |
    'allowSplitNcFromCreate' |
    'allowSplitNcFromDisp' |
    'allowSubscribeAllLogin' |
    'allowSubscribeOwnLogin' |
    'allowTaskEditOutOfSeq' |
    'allowTaskPlanSequence' |
    'allowTaskPlanWoSkill' |
    'allowUserHoldNc' |
    'allowViewPurchDetailsBtn' |
    'allowViewWdPriorToWcl' |
    'alwApprGroupAdd' |
    'alwClearIfRvrs' |
    'alwEditWoRev' |
    'alwEditWoRevCls' |
    'alwProcessGridExport' |
    'alwProcessRptPrint' |
    'alwReassign' |
    'alwRvrsRvsCls' |
    'alwRvrsRvsOther' |
    'apprOverride' |
    'modSpecificMotd' |
    'sprvsrApprReq' |
    'useTemplates';

export interface ncPwadminExtended extends Omit<NcPwadmin, ncPwadminBooleanKeys> {
    allowCompleteBesidesAssign?: boolean | string;
    allowConfigUpdate?: boolean | string;
    allowCopyNc?: boolean | string;
    allowDocumentCreation?: boolean | string;
    allowEarlyEditWcaComments?: boolean | string;
    allowEarlyEditWclComments?: boolean | string;
    allowEditAssignedTo?: boolean | string;
    allowEditDescTaskPlan?: boolean | string;
    allowEditDescTaskPlanTemp?: boolean | string;
    allowEditInvestigation?: boolean | string;
    allowEditKeyData?: boolean | string;
    allowEditKeyTaskData?: boolean | string;
    allowEditTaskPlanReq?: boolean | string;
    allowFracasReporting?: boolean | string;
    allowLinkIpToNc?: boolean | string;
    allowMaintainPriority?: boolean | string;
    allowMarkDispActionComp?: boolean | string;
    allowMarkDispInspectComp?: boolean | string;
    allowMarkInspectComplete?: boolean | string;
    allowMarkTaskComplete?: boolean | string;
    allowMassComments?: boolean | string;
    allowMassEmail?: boolean | string;
    allowMassProcess?: boolean | string;
    allowMassReverse?: boolean | string;
    allowMultipleNc?: boolean | string;
    allowPhysicalAccountProcess?: boolean | string;
    allowProcDis?: boolean | string;
    allowProcPre?: boolean | string;
    allowProcWca?: boolean | string;
    allowProcWcl?: boolean | string;
    allowReassignEmailCc?: boolean | string;
    allowRemoveTaskComplete?: boolean | string;
    allowSplitNcFromCreate?: boolean | string;
    allowSplitNcFromDisp?: boolean | string;
    allowSubscribeAllLogin?: boolean | string;
    allowSubscribeOwnLogin?: boolean | string;
    allowTaskEditOutOfSeq?: boolean | string;
    allowTaskPlanSequence?: boolean | string;
    allowTaskPlanWoSkill?: boolean | string;
    allowUserHoldNc?: boolean | string;
    allowViewPurchDetailsBtn?: boolean | string;
    allowViewWdPriorToWcl?: boolean | string;
    alwApprGroupAdd?: boolean | string;
    alwClearIfRvrs?: boolean | string;
    alwEditWoRev?: boolean | string;
    alwEditWoRevCls?: boolean | string;
    alwProcessGridExport?: boolean | string;
    alwProcessRptPrint?: boolean | string;
    alwReassign?: boolean | string;
    alwRvrsRvsCls?: boolean | string;
    alwRvrsRvsOther?: boolean | string;
    apprOverride?: boolean | string;
    modSpecificMotd?: boolean | string;
    sprvsrApprReq?: boolean | string;
    useTemplates?: boolean | string;
}



@Component({
    selector: 'non-conformance-module',
    templateUrl: './nonConformanceModule.html'
})

export class NonConformanceModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    nonConformanceModuleService: NonConformanceModuleService;
    messageDialogBoxService: any;
    nonConformance: ncPwadminExtended;

    constructor(angularDataService: AngularDataService,
        nonConformanceModuleService: NonConformanceModuleService,
        messageDialogBoxService: MessageDialogBoxService) {
        this.name = 'nonConformanceModule';
        this.dataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();


        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }
    /*
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'nonConformanceModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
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
        data.ncPwadmin.modSpecificMotd = data.ncPwadmin.modSpecificMotd == 'T' ? true : false;
        data.ncPwadmin.allowDocumentCreation = data.ncPwadmin.allowDocumentCreation == 'T' ? true : false;
        data.ncPwadmin.sprvsrApprReq = data.ncPwadmin.sprvsrApprReq == 'T' ? true : false;
        data.ncPwadmin.allowFracasReporting = data.ncPwadmin.allowFracasReporting == 'T' ? true : false;
        data.ncPwadmin.useTemplates = data.ncPwadmin.useTemplates == 'T' ? true : false;
        data.ncPwadmin.allowPhysicalAccountProcess = data.ncPwadmin.allowPhysicalAccountProcess == 'T' ? true : false;
        data.ncPwadmin.allowLinkIpToNc = data.ncPwadmin.allowLinkIpToNc == 'T' ? true : false;
        data.ncPwadmin.allowMarkDispActionComp = data.ncPwadmin.allowMarkDispActionComp == 'T' ? true : false;
        data.ncPwadmin.allowUserHoldNc = data.ncPwadmin.allowUserHoldNc == 'T' ? true : false;
        data.ncPwadmin.allowConfigUpdate = data.ncPwadmin.allowConfigUpdate == 'T' ? true : false;
        data.ncPwadmin.allowEarlyEditWclComments = data.ncPwadmin.allowEarlyEditWclComments == 'T' ? true : false;
        data.ncPwadmin.allowEarlyEditWcaComments = data.ncPwadmin.allowEarlyEditWcaComments == 'T' ? true : false;
        data.ncPwadmin.allowViewWdPriorToWcl = data.ncPwadmin.allowViewWdPriorToWcl == 'T' ? true : false;
        data.ncPwadmin.allowMarkDispInspectComp = data.ncPwadmin.allowMarkDispInspectComp == 'T' ? true : false;
        data.ncPwadmin.alwApprGroupAdd = data.ncPwadmin.alwApprGroupAdd == 'T' ? true : false;
        data.ncPwadmin.apprOverride = data.ncPwadmin.apprOverride == 'T' ? true : false;
        data.ncPwadmin.alwReassign = data.ncPwadmin.alwReassign == 'T' ? true : false;
        data.ncPwadmin.alwEditWoRev = data.ncPwadmin.alwEditWoRev == 'T' ? true : false;
        data.ncPwadmin.alwEditWoRevCls = data.ncPwadmin.alwEditWoRevCls == 'T' ? true : false;
        data.ncPwadmin.alwRvrsRvsOther = data.ncPwadmin.alwRvrsRvsOther == 'T' ? true : false;
        data.ncPwadmin.alwRvrsRvsCls = data.ncPwadmin.alwRvrsRvsCls == 'T' ? true : false;
        data.ncPwadmin.alwClearIfRvrs = data.ncPwadmin.alwClearIfRvrs == 'T' ? true : false;
        data.ncPwadmin.allowReassignEmailCc = data.ncPwadmin.allowReassignEmailCc == 'T' ? true : false;
        data.ncPwadmin.allowMaintainPriority = data.ncPwadmin.allowMaintainPriority == 'T' ? true : false;
        data.ncPwadmin.allowEditKeyData = data.ncPwadmin.allowEditKeyData == 'T' ? true : false;
        data.ncPwadmin.alwProcessRptPrint = data.ncPwadmin.alwProcessRptPrint == 'T' ? true : false;
        data.ncPwadmin.alwProcessGridExport = data.ncPwadmin.alwProcessGridExport == 'T' ? true : false;
        data.ncPwadmin.allowViewPurchDetailsBtn = data.ncPwadmin.allowViewPurchDetailsBtn == 'T' ? true : false;
        data.ncPwadmin.allowMassComments = data.ncPwadmin.allowMassComments == 'T' ? true : false;
        data.ncPwadmin.allowMultipleNc = data.ncPwadmin.allowMultipleNc == 'T' ? true : false;
        data.ncPwadmin.allowSplitNcFromCreate = data.ncPwadmin.allowSplitNcFromCreate == 'T' ? true : false;
        data.ncPwadmin.allowMassEmail = data.ncPwadmin.allowMassEmail == 'T' ? true : false;
        data.ncPwadmin.allowMassProcess = data.ncPwadmin.allowMassProcess == 'T' ? true : false;
        data.ncPwadmin.allowSplitNcFromDisp = data.ncPwadmin.allowSplitNcFromDisp == 'T' ? true : false;
        data.ncPwadmin.allowMassReverse = data.ncPwadmin.allowMassReverse == 'T' ? true : false;
        data.ncPwadmin.allowCopyNc = data.ncPwadmin.allowCopyNc == 'T' ? true : false;
        data.ncPwadmin.allowProcPre = data.ncPwadmin.allowProcPre == 'T' ? true : false;
        data.ncPwadmin.allowProcWca = data.ncPwadmin.allowProcWca == 'T' ? true : false;
        data.ncPwadmin.allowProcDis = data.ncPwadmin.allowProcDis == 'T' ? true : false;
        data.ncPwadmin.allowProcWcl = data.ncPwadmin.allowProcWcl == 'T' ? true : false;
        data.ncPwadmin.allowSubscribeOwnLogin = data.ncPwadmin.allowSubscribeOwnLogin == 'T' ? true : false;
        data.ncPwadmin.allowSubscribeAllLogin = data.ncPwadmin.allowSubscribeAllLogin == 'T' ? true : false;
        data.ncPwadmin.allowEditTaskPlanReq = data.ncPwadmin.allowEditTaskPlanReq == 'T' ? true : false;
        data.ncPwadmin.allowRemoveTaskComplete = data.ncPwadmin.allowRemoveTaskComplete == 'T' ? true : false;
        data.ncPwadmin.allowMarkTaskComplete = data.ncPwadmin.allowMarkTaskComplete == 'T' ? true : false;
        data.ncPwadmin.allowMarkInspectComplete = data.ncPwadmin.allowMarkInspectComplete == 'T' ? true : false;
        data.ncPwadmin.allowTaskPlanSequence = data.ncPwadmin.allowTaskPlanSequence == 'T' ? true : false;
        data.ncPwadmin.allowTaskEditOutOfSeq = data.ncPwadmin.allowTaskEditOutOfSeq == 'T' ? true : false;
        data.ncPwadmin.allowEditDescTaskPlanTemp = data.ncPwadmin.allowEditDescTaskPlanTemp == 'T' ? true : false;
        data.ncPwadmin.allowEditDescTaskPlan = data.ncPwadmin.allowEditDescTaskPlan == 'T' ? true : false;
        data.ncPwadmin.allowCompleteBesidesAssign = data.ncPwadmin.allowCompleteBesidesAssign == 'T' ? true : false;
        data.ncPwadmin.allowEditAssignedTo = data.ncPwadmin.allowEditAssignedTo == 'T' ? true : false;
        data.ncPwadmin.allowEditKeyTaskData = data.ncPwadmin.allowEditKeyTaskData == 'T' ? true : false;
        if (!data.ncPwadmin.allowEditInvestigation) data.ncPwadmin.allowEditInvestigation = 0;
        if (!data.ncPwadmin.allowTaskPlanWoSkill) data.ncPwadmin.allowTaskPlanWoSkill = 2;
        if (data.ncPwadmin.ncPwadminExt) {
            data.ncPwadmin.allowModifyNcWorkflow = data.ncPwadmin.ncPwadminExt.allowModifyNcWorkflow === 'T' ? true : false;
            data.ncPwadmin.ncPwadminExtPk = data.ncPwadmin.ncPwadminExt.ncPwadminPk;
        } else {
            data.ncPwadmin.allowModifyNcWorkflow = 'T';
            data.ncPwadmin.ncPwadminExtPk = 0;
        }
        return data;
    }

    processRequestForSave(nonConformance) {
        nonConformance.modSpecificMotd = nonConformance.modSpecificMotd == true ? 'T' : 'F';
        nonConformance.allowDocumentCreation = nonConformance.allowDocumentCreation == true ? 'T' : 'F';
        nonConformance.sprvsrApprReq = nonConformance.sprvsrApprReq == true ? 'T' : 'F';
        nonConformance.allowFracasReporting = nonConformance.allowFracasReporting == true ? 'T' : 'F';
        nonConformance.useTemplates = nonConformance.useTemplates == true ? 'T' : 'F';
        nonConformance.allowPhysicalAccountProcess = nonConformance.allowPhysicalAccountProcess == true ? 'T' : 'F';
        nonConformance.allowLinkIpToNc = nonConformance.allowLinkIpToNc == true ? 'T' : 'F';
        nonConformance.allowMarkDispActionComp = nonConformance.allowMarkDispActionComp == true ? 'T' : 'F';
        nonConformance.allowUserHoldNc = nonConformance.allowUserHoldNc == true ? 'T' : 'F';
        nonConformance.allowConfigUpdate = nonConformance.allowConfigUpdate == true ? 'T' : 'F';
        nonConformance.allowEarlyEditWclComments = nonConformance.allowEarlyEditWclComments == true ? 'T' : 'F';
        nonConformance.allowEarlyEditWcaComments = nonConformance.allowEarlyEditWcaComments == true ? 'T' : 'F';
        nonConformance.allowViewWdPriorToWcl = nonConformance.allowViewWdPriorToWcl == true ? 'T' : 'F';
        nonConformance.allowMarkDispInspectComp = nonConformance.allowMarkDispInspectComp == true ? 'T' : 'F';
        nonConformance.alwApprGroupAdd = nonConformance.alwApprGroupAdd == true ? 'T' : 'F';
        nonConformance.apprOverride = nonConformance.apprOverride == true ? 'T' : 'F';
        nonConformance.alwReassign = nonConformance.alwReassign == true ? 'T' : 'F';
        nonConformance.alwEditWoRev = nonConformance.alwEditWoRev == true ? 'T' : 'F';
        nonConformance.alwEditWoRevCls = nonConformance.alwEditWoRevCls == true ? 'T' : 'F';
        nonConformance.alwRvrsRvsOther = nonConformance.alwRvrsRvsOther == true ? 'T' : 'F';
        nonConformance.alwRvrsRvsCls = nonConformance.alwRvrsRvsCls == true ? 'T' : 'F';
        nonConformance.alwClearIfRvrs = nonConformance.alwClearIfRvrs == true ? 'T' : 'F';
        nonConformance.allowReassignEmailCc = nonConformance.allowReassignEmailCc == true ? 'T' : 'F';
        nonConformance.allowMaintainPriority = nonConformance.allowMaintainPriority == true ? 'T' : 'F';
        nonConformance.allowEditKeyData = nonConformance.allowEditKeyData == true ? 'T' : 'F';
        nonConformance.alwProcessRptPrint = nonConformance.alwProcessRptPrint == true ? 'T' : 'F';
        nonConformance.alwProcessGridExport = nonConformance.alwProcessGridExport == true ? 'T' : 'F';
        nonConformance.allowViewPurchDetailsBtn = nonConformance.allowViewPurchDetailsBtn == true ? 'T' : 'F';
        nonConformance.allowMassComments = nonConformance.allowMassComments == true ? 'T' : 'F';
        nonConformance.allowMultipleNc = nonConformance.allowMultipleNc == true ? 'T' : 'F';
        nonConformance.allowSplitNcFromCreate = nonConformance.allowSplitNcFromCreate == true ? 'T' : 'F';
        nonConformance.allowMassEmail = nonConformance.allowMassEmail == true ? 'T' : 'F';
        nonConformance.allowMassProcess = nonConformance.allowMassProcess == true ? 'T' : 'F';
        nonConformance.allowSplitNcFromDisp = nonConformance.allowSplitNcFromDisp == true ? 'T' : 'F';
        nonConformance.allowMassReverse = nonConformance.allowMassReverse == true ? 'T' : 'F';
        nonConformance.allowCopyNc = nonConformance.allowCopyNc == true ? 'T' : 'F';
        nonConformance.allowProcPre = nonConformance.allowProcPre == true ? 'T' : 'F';
        nonConformance.allowProcWca = nonConformance.allowProcWca == true ? 'T' : 'F';
        nonConformance.allowProcDis = nonConformance.allowProcDis == true ? 'T' : 'F';
        nonConformance.allowProcWcl = nonConformance.allowProcWcl == true ? 'T' : 'F';
        nonConformance.allowSubscribeOwnLogin = nonConformance.allowSubscribeOwnLogin == true ? 'T' : 'F';
        nonConformance.allowSubscribeAllLogin = nonConformance.allowSubscribeAllLogin == true ? 'T' : 'F';
        nonConformance.allowEditTaskPlanReq = nonConformance.allowEditTaskPlanReq == true ? 'T' : 'F';
        nonConformance.allowRemoveTaskComplete = nonConformance.allowRemoveTaskComplete == true ? 'T' : 'F';
        nonConformance.allowMarkTaskComplete = nonConformance.allowMarkTaskComplete == true ? 'T' : 'F';
        nonConformance.allowMarkInspectComplete = nonConformance.allowMarkInspectComplete == true ? 'T' : 'F';
        nonConformance.allowTaskPlanSequence = nonConformance.allowTaskPlanSequence == true ? 'T' : 'F';
        nonConformance.allowTaskEditOutOfSeq = nonConformance.allowTaskEditOutOfSeq == true ? 'T' : 'F';
        nonConformance.allowEditDescTaskPlanTemp = nonConformance.allowEditDescTaskPlanTemp == true ? 'T' : 'F';
        nonConformance.allowEditDescTaskPlan = nonConformance.allowEditDescTaskPlan == true ? 'T' : 'F';
        nonConformance.allowCompleteBesidesAssign = nonConformance.allowCompleteBesidesAssign == true ? 'T' : 'F';
        nonConformance.allowEditAssignedTo = nonConformance.allowEditAssignedTo == true ? 'T' : 'F';
        nonConformance.allowEditKeyTaskData = nonConformance.allowEditKeyTaskData == true ? 'T' : 'F';
        nonConformance.allowTaskPlanWoSkill = nonConformance.allowTaskPlanWoSkill;
        nonConformance.allowEditInvestigation = nonConformance.allowEditInvestigation;
        if (!nonConformance.securityGroup) nonConformance.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!nonConformance.businessUnit) nonConformance.businessUnit = this.userData.businessUnit;
        nonConformance.ncPwadminExt = {
            'businessUnit': nonConformance.businessUnit,
            'securityGroup': nonConformance.securityGroup,
            'allowModifyNcWorkflow': nonConformance.allowModifyNcWorkflow ? 'T' : 'F',
            'ncPwadminPk': nonConformance.ncPwadminExtPk
        };
        return nonConformance;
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
            $log.info("getModuleSetupData: ", result);
            let data = result.data;
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.ncPwadmin = data.ncPwAdmin;
                if (data.ncPwadmin == null) {
                    data.ncPwadmin = {};
                }
                data = this.processDataFromResponse(data);
                self.nonConformance = data.ncPwadmin;
            }
        });
        */

        this.nonConformanceModuleService.getModuleSetupDataForNC(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                //data.ncPwadmin = data.ncPwAdmin;
                if (data["ncPwadmin"] == null) {
                    data["ncPwadmin"] = {};
                }
                data = this.processDataFromResponse(data);
                this.nonConformance = data["ncPwadmin"];
            }
        });


    }

    allowSubscribeAllLoginUpdated() {
        if (this.nonConformance) {
            this.nonConformance.allowSubscribeOwnLogin = this.nonConformance.allowSubscribeAllLogin ? false : this.nonConformance.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.nonConformance) {
            this.nonConformance.allowSubscribeAllLogin = this.nonConformance.allowSubscribeOwnLogin ? false : this.nonConformance.allowSubscribeAllLogin;
        }
    }

    performUpdate() {
        let requestNonConformance = this.processRequestForSave(lodash.cloneDeep(this.nonConformance));
        let params = {
            "ncPwadmin": requestNonConformance
        };

        /*
        this.dataService.saveOrUpdateNonConformanceModule(params).then(result => {
            let data = result.data;
            if (data && data.ncPwAdmin) {
                angular.element('#nonConformanceModule').modal('hide');
            }
        });
        */
        this.nonConformanceModuleService.saveOrUpdateNonConformanceModule(params)
        .subscribe(data => {
            if (data) {
                hideModal("#nonConformanceModule");
            }
        });

    }

    openNonConformanceModule(param) {
        this.parentScope = param;
        //angular.element("#nonConformanceModule").modal("show");
        showModal("#nonConformanceModule");
        this.initializeData();
    }
}



