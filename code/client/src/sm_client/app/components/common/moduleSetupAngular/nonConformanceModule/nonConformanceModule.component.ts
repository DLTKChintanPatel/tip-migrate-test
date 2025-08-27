// LINT_TAG 69252A926D805E1FB2516004AA93125DE884403BC5FF463741E574EDA74A6E37
'use strict';

import { Component, Input } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwAdmin.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../enums-angular';
import { NonConformanceModuleService } from './nonConformanceModule.service';

export type ncPwAdminBooleanKeys = 'allowCompleteBesidesAssign' |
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
    'allowEditDispTaskInstructions' |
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

export interface ncPwAdminExtended extends Omit<NcPwadmin, ncPwAdminBooleanKeys> {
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
    allowEditDispTaskInstructions?: boolean | string;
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
    templateUrl: './nonConformanceModule.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class NonConformanceModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    angularDataService: AngularDataService;
    nonConformanceModuleService: NonConformanceModuleService;
    messageDialogBoxService: any;
    nonConformance: ncPwAdminExtended;

    constructor(angularDataService: AngularDataService,
        nonConformanceModuleService: NonConformanceModuleService,
        messageDialogBoxService: MessageDialogBoxService) {
        this.name = 'nonConformanceModule';
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.nonConformanceModuleService = nonConformanceModuleService;
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }
    
    processDataFromResponse(data) {
        data.ncPwAdmin.modSpecificMotd = data.ncPwAdmin.modSpecificMotd == 'T' ? true : false;
        data.ncPwAdmin.allowDocumentCreation = data.ncPwAdmin.allowDocumentCreation == 'T' ? true : false;
        data.ncPwAdmin.sprvsrApprReq = data.ncPwAdmin.sprvsrApprReq == 'T' ? true : false;
        data.ncPwAdmin.allowFracasReporting = data.ncPwAdmin.allowFracasReporting == 'T' ? true : false;
        data.ncPwAdmin.useTemplates = data.ncPwAdmin.useTemplates == 'T' ? true : false;
        data.ncPwAdmin.allowPhysicalAccountProcess = data.ncPwAdmin.allowPhysicalAccountProcess == 'T' ? true : false;
        data.ncPwAdmin.allowLinkIpToNc = data.ncPwAdmin.allowLinkIpToNc == 'T' ? true : false;
        data.ncPwAdmin.allowMarkDispActionComp = data.ncPwAdmin.allowMarkDispActionComp == 'T' ? true : false;
        data.ncPwAdmin.allowUserHoldNc = data.ncPwAdmin.allowUserHoldNc == 'T' ? true : false;
        data.ncPwAdmin.allowConfigUpdate = data.ncPwAdmin.allowConfigUpdate == 'T' ? true : false;
        data.ncPwAdmin.allowEarlyEditWclComments = data.ncPwAdmin.allowEarlyEditWclComments == 'T' ? true : false;
        data.ncPwAdmin.allowEarlyEditWcaComments = data.ncPwAdmin.allowEarlyEditWcaComments == 'T' ? true : false;
        data.ncPwAdmin.allowViewWdPriorToWcl = data.ncPwAdmin.allowViewWdPriorToWcl == 'T' ? true : false;
        data.ncPwAdmin.allowMarkDispInspectComp = data.ncPwAdmin.allowMarkDispInspectComp == 'T' ? true : false;
        data.ncPwAdmin.alwApprGroupAdd = data.ncPwAdmin.alwApprGroupAdd == 'T' ? true : false;
        data.ncPwAdmin.apprOverride = data.ncPwAdmin.apprOverride == 'T' ? true : false;
        data.ncPwAdmin.alwReassign = data.ncPwAdmin.alwReassign == 'T' ? true : false;
        data.ncPwAdmin.alwEditWoRev = data.ncPwAdmin.alwEditWoRev == 'T' ? true : false;
        data.ncPwAdmin.alwEditWoRevCls = data.ncPwAdmin.alwEditWoRevCls == 'T' ? true : false;
        data.ncPwAdmin.alwRvrsRvsOther = data.ncPwAdmin.alwRvrsRvsOther == 'T' ? true : false;
        data.ncPwAdmin.alwRvrsRvsCls = data.ncPwAdmin.alwRvrsRvsCls == 'T' ? true : false;
        data.ncPwAdmin.alwClearIfRvrs = data.ncPwAdmin.alwClearIfRvrs == 'T' ? true : false;
        data.ncPwAdmin.allowReassignEmailCc = data.ncPwAdmin.allowReassignEmailCc == 'T' ? true : false;
        data.ncPwAdmin.allowMaintainPriority = data.ncPwAdmin.allowMaintainPriority == 'T' ? true : false;
        data.ncPwAdmin.allowEditKeyData = data.ncPwAdmin.allowEditKeyData == 'T' ? true : false;
        data.ncPwAdmin.alwProcessRptPrint = data.ncPwAdmin.alwProcessRptPrint == 'T' ? true : false;
        data.ncPwAdmin.alwProcessGridExport = data.ncPwAdmin.alwProcessGridExport == 'T' ? true : false;
        data.ncPwAdmin.allowViewPurchDetailsBtn = data.ncPwAdmin.allowViewPurchDetailsBtn == 'T' ? true : false;
        data.ncPwAdmin.allowMassComments = data.ncPwAdmin.allowMassComments == 'T' ? true : false;
        data.ncPwAdmin.allowMultipleNc = data.ncPwAdmin.allowMultipleNc == 'T' ? true : false;
        data.ncPwAdmin.allowSplitNcFromCreate = data.ncPwAdmin.allowSplitNcFromCreate == 'T' ? true : false;
        data.ncPwAdmin.allowMassEmail = data.ncPwAdmin.allowMassEmail == 'T' ? true : false;
        data.ncPwAdmin.allowMassProcess = data.ncPwAdmin.allowMassProcess == 'T' ? true : false;
        data.ncPwAdmin.allowSplitNcFromDisp = data.ncPwAdmin.allowSplitNcFromDisp == 'T' ? true : false;
        data.ncPwAdmin.allowMassReverse = data.ncPwAdmin.allowMassReverse == 'T' ? true : false;
        data.ncPwAdmin.allowCopyNc = data.ncPwAdmin.allowCopyNc == 'T' ? true : false;
        data.ncPwAdmin.allowProcPre = data.ncPwAdmin.allowProcPre == 'T' ? true : false;
        data.ncPwAdmin.allowProcWca = data.ncPwAdmin.allowProcWca == 'T' ? true : false;
        data.ncPwAdmin.allowProcDis = data.ncPwAdmin.allowProcDis == 'T' ? true : false;
        data.ncPwAdmin.allowProcWcl = data.ncPwAdmin.allowProcWcl == 'T' ? true : false;
        data.ncPwAdmin.allowSubscribeOwnLogin = data.ncPwAdmin.allowSubscribeOwnLogin == 'T' ? true : false;
        data.ncPwAdmin.allowSubscribeAllLogin = data.ncPwAdmin.allowSubscribeAllLogin == 'T' ? true : false;
        data.ncPwAdmin.allowEditTaskPlanReq = data.ncPwAdmin.allowEditTaskPlanReq == 'T' ? true : false;
        data.ncPwAdmin.allowRemoveTaskComplete = data.ncPwAdmin.allowRemoveTaskComplete == 'T' ? true : false;
        data.ncPwAdmin.allowMarkTaskComplete = data.ncPwAdmin.allowMarkTaskComplete == 'T' ? true : false;
        data.ncPwAdmin.allowMarkInspectComplete = data.ncPwAdmin.allowMarkInspectComplete == 'T' ? true : false;
        data.ncPwAdmin.allowTaskPlanSequence = data.ncPwAdmin.allowTaskPlanSequence == 'T' ? true : false;
        data.ncPwAdmin.allowTaskEditOutOfSeq = data.ncPwAdmin.allowTaskEditOutOfSeq == 'T' ? true : false;
        data.ncPwAdmin.allowEditDescTaskPlanTemp = data.ncPwAdmin.allowEditDescTaskPlanTemp == 'T' ? true : false;
        data.ncPwAdmin.allowEditDescTaskPlan = data.ncPwAdmin.allowEditDescTaskPlan == 'T' ? true : false;
        data.ncPwAdmin.allowCompleteBesidesAssign = data.ncPwAdmin.allowCompleteBesidesAssign == 'T' ? true : false;
        data.ncPwAdmin.allowEditAssignedTo = data.ncPwAdmin.allowEditAssignedTo == 'T' ? true : false;
        data.ncPwAdmin.allowEditDispTaskInstructions = data.ncPwAdmin.allowEditDispTaskInstructions == 'T' ? true : false;
        if (!data.ncPwAdmin.allowEditInvestigation) data.ncPwAdmin.allowEditInvestigation = 0;
        if (!data.ncPwAdmin.allowTaskPlanWoSkill) data.ncPwAdmin.allowTaskPlanWoSkill = 2;
        if (data.ncPwAdmin.ncPwAdminExt) {
            data.ncPwAdmin.allowModifyNcWorkflow = data.ncPwAdmin.ncPwAdminExt.allowModifyNcWorkflow === 'T' ? true : false;
            data.ncPwAdmin.ncPwAdminExtPk = data.ncPwAdmin.ncPwAdminExt.ncPwAdminPk;
        } else {
            data.ncPwAdmin.allowModifyNcWorkflow = 'T';
            data.ncPwAdmin.ncPwAdminExtPk = 0;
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
        nonConformance.allowEditDispTaskInstructions = nonConformance.allowEditDispTaskInstructions == true ? 'T' : 'F';
        nonConformance.allowTaskPlanWoSkill = nonConformance.allowTaskPlanWoSkill;
        nonConformance.allowEditInvestigation = nonConformance.allowEditInvestigation;
        if (!nonConformance.securityGroup) nonConformance.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        if (!nonConformance.businessUnit) nonConformance.businessUnit = this.userData.businessUnit;
        nonConformance.ncPwAdminExt = {
            'businessUnit': nonConformance.businessUnit,
            'securityGroup': nonConformance.securityGroup,
            'allowModifyNcWorkflow': nonConformance.allowModifyNcWorkflow ? 'T' : 'F',
            'ncPwAdminPk': nonConformance.ncPwAdminExtPk
        };
        return nonConformance;
    }

    initializeData(): void {
        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.parentScope.domain.currentSelectedModule
        };
        this.nonConformanceModuleService.getModuleSetupDataForNC(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data["ncPwAdmin"] == null) {
                    data["ncPwAdmin"] = {};
                }
                data = this.processDataFromResponse(data);
                this.nonConformance = data["ncPwAdmin"];
            }
        });
    }

    allowSubscribeAllLoginUpdated():void {
        if (this.nonConformance) {
            this.nonConformance.allowSubscribeOwnLogin = this.nonConformance.allowSubscribeAllLogin ? false : this.nonConformance.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated():void {
        if (this.nonConformance) {
            this.nonConformance.allowSubscribeAllLogin = this.nonConformance.allowSubscribeOwnLogin ? false : this.nonConformance.allowSubscribeAllLogin;
        }
    }

    performUpdate():void {
        let requestNonConformance = this.processRequestForSave(lodash.cloneDeep(this.nonConformance));
        let params = {
            "ncPwadmin": requestNonConformance
        };
        this.nonConformanceModuleService.saveOrUpdateNonConformanceModule(params)
        .subscribe(data => {
            if (data) {
                hideModal("#nonConformanceModule");
            }
        });
    }

    openNonConformanceModule(param):void {
        this.parentScope = param;
        showModal("#nonConformanceModule");
        this.initializeData();
    }
}

