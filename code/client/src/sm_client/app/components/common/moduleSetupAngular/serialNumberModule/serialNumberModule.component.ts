// LINT_TAG 286A48CCDCC5FFC50BBA406D9AE50B3DEE035B79382E20430F5E2D6556231121
'use strict';
import { Component, Input } from '@angular/core';
import $log from 'hlog';

import lodash from "lodash";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SnPwadmin } from 'src/sm_client/app/common/dataservice/domain/snPwadmin.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../enums-angular';
import { SerialNumberModuleService } from './serialNumberModule.service';


@Component({
    selector: 'serial-number-module',
    templateUrl: './serialNumberModule.html'
})
export class SerialNumberModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    serialNumberModuleService: SerialNumberModuleService;
    messageDialogBoxService: MessageDialogBoxService;
    checkBoxesDefaultFalse: string[];
    checkBoxesDefaultTrue: string[];
    snPwadmin: snPwadminExtended;


    constructor(angulearDataService: AngularDataService,
        serialNumberModuleService: SerialNumberModuleService,
        messageDialogBoxService: MessageDialogBoxService) {
        this.name = 'serialNumberModule';
        this.dataService = angulearDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.checkBoxesDefaultFalse = [
            'upperConfigDel',
            'lowerConfigDel',
            'promptUserForBom',
            'allowChangeTraceMethod',
            'allowSnUnassign',
            'allowConfigCreate',
            'allowConfigUpdate',
            'allowEditConfigEffDate',
            'allowEditRevDiffInConfig',
            'allowEditDesignRev',
            'forcePwOnDeviceAppr',
            'allowLowerQaConfirm',
            'allowLowerConfigInsert',
            'allowDevhistPriorConfig',
            'allowAutoCustSnAssign'
        ];
        this.checkBoxesDefaultTrue = [
            'modSpecificMotd',
            'allowConfigComplete',
            'allowDeviceApprConfig',
            'allowModifyKeyDataConfig',
            'allowChangeNontraceFields',
            'allowCreateNewConfig',
            'allowRefreshPartRevision',
            'allowModifyKeyDataBom',
            'allowCopyBom',
            'allowSecControlData',
            'allowLimitOpcodeConfigs',
            'allowManualSnAssign',
        ];

        //this.enums = new Enums();

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    /*
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'serialNumberModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.checkBoxesDefaultFalse = [
            'upperConfigDel',
            'lowerConfigDel',
            'promptUserForBom',
            'allowChangeTraceMethod',
            'allowSnUnassign',
            'allowConfigCreate',
            'allowConfigUpdate',
            'allowEditConfigEffDate',
            'allowEditRevDiffInConfig',
            'allowEditDesignRev',
            'forcePwOnDeviceAppr',
            'allowLowerQaConfirm',
            'allowLowerConfigInsert',
            'allowDevhistPriorConfig',
            'allowAutoCustSnAssign'
        ];
        this.checkBoxesDefaultTrue = [
            'modSpecificMotd',
            'allowConfigComplete',
            'allowDeviceApprConfig',
            'allowModifyKeyDataConfig',
            'allowChangeNontraceFields',
            'allowCreateNewConfig',
            'allowRefreshPartRevision',
            'allowModifyKeyDataBom',
            'allowCopyBom',
            'allowSecControlData',
            'allowLimitOpcodeConfigs',
            'allowManualSnAssign',
        ];
        currentScope = this;
        this.enums = new Enums();

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }
    */

    processDataFromResponse(data) {
        if (!data) {
            data = {};
        }
        this.checkBoxesDefaultFalse.forEach(checkBox => {
            data[checkBox] = data[checkBox] == 'T' ? true : false;
        });
        this.checkBoxesDefaultTrue.forEach(checkBox => {
            data[checkBox] = data[checkBox] == 'F' ? false : true;
        });
        return data;
    }

    processRequestForSave(data) {
        let checkBoxes = this.checkBoxesDefaultTrue.concat(this.checkBoxesDefaultFalse);
        checkBoxes.forEach(checkBox => {
            data[checkBox] = data[checkBox] == true ? 'T' : 'F';
        });
        return data;
    }

    initializeData() {
        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.parentScope.domain.currentSelectedModule
        };

        this.serialNumberModuleService.getModuleSetupDataFoSN(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.snPwadmin = this.processDataFromResponse(data.snPwadmin);
                //angular.element("#snPwadminModule").modal("show");
                showModal('#snPwadminModule');
            }
        });

        /*
        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            $log.info("initializeData result: ".result);
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                self.snPwadmin = this.processDataFromResponse(data.snPwadmin);
                angular.element("#snPwadminModule").modal("show");
            }
        });
        */


    }

    showWarningMessage(keyFori18nTranslation) {
        let translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (this.vari[0][translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = this.vari[0][translatedi18nPropertyValue];
        }
        this.messageDialogBoxService.show(translatedi18nPropertyValue, MESSAGE_DIALOG_BOX.OK);
    }

    performUpdate() {
        let snPwadmin = this.processRequestForSave(lodash.cloneDeep(this.snPwadmin));
        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "snPwadmin": snPwadmin
        };
        if (params.snPwadmin && !params.snPwadmin.securityGroup) {
            params.snPwadmin.securityGroup = params.securityGroup;
        }

        this.serialNumberModuleService.saveOrUpdateSerialNumberModule(params)
        .subscribe(data => {
            if (data['message']) {
                this.showWarningMessage(data['message']);
            } else {
                hideModal("#snPwadminModule");
            }
        });

        /*
        this.dataService.saveOrUpdateSerialNumberModule(params).then(result => {
            let data = result.data;
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                angular.element("#snPwadminModule").modal("hide");
            }
        });
        */
    }

    openSerialNumberModule(params) {
        this.parentScope = params;
        this.initializeData();
    }
}

export type snPwadminBooleanKeys = 'upperConfigDel' |
    'lowerConfigDel' |
    'promptUserForBom' |
    'allowChangeTraceMethod' |
    'allowSnUnassign' |
    'allowConfigCreate' |
    'allowConfigUpdate' |
    'allowEditConfigEffDate' |
    'allowEditRevDiffInConfig' |
    'allowEditDesignRev' |
    'forcePwOnDeviceAppr' |
    'allowLowerQaConfirm' |
    'allowLowerConfigInsert' |
    'allowDevhistPriorConfig' |
    'allowAutoCustSnAssign' |
    'modSpecificMotd' |
    'allowConfigComplete' |
    'allowDeviceApprConfig' |
    'allowModifyKeyDataConfig' |
    'allowChangeNontraceFields' |
    'allowCreateNewConfig' |
    'allowRefreshPartRevision' |
    'allowModifyKeyDataBom' |
    'allowCopyBom' |
    'allowSecControlData' |
    'allowLimitOpcodeConfigs' |
    'allowManualSnAssign';

export interface snPwadminExtended extends Omit<SnPwadmin, snPwadminBooleanKeys> {
    upperConfigDel?: boolean | string;
    lowerConfigDel?: boolean | string;
    promptUserForBom?: boolean | string;
    allowChangeTraceMethod?: boolean | string;
    allowSnUnassign?: boolean | string;
    allowConfigCreate?: boolean | string;
    allowConfigUpdate?: boolean | string;
    allowEditConfigEffDate?: boolean | string;
    allowEditRevDiffInConfig?: boolean | string;
    allowEditDesignRev?: boolean | string;
    forcePwOnDeviceAppr?: boolean | string;
    allowLowerQaConfirm?: boolean | string;
    allowLowerConfigInsert?: boolean | string;
    allowDevhistPriorConfig?: boolean | string;
    allowAutoCustSnAssign?: boolean | string;
    modSpecificMotd?: boolean | string;
    allowConfigComplete?: boolean | string;
    allowDeviceApprConfig?: boolean | string;
    allowModifyKeyDataConfig?: boolean | string;
    allowChangeNontraceFields?: boolean | string;
    allowCreateNewConfig?: boolean | string;
    allowRefreshPartRevision?: boolean | string;
    allowModifyKeyDataBom?: boolean | string;
    allowCopyBom?: boolean | string;
    allowSecControlData?: boolean | string;
    allowLimitOpcodeConfigs?: boolean | string;
    allowManualSnAssign?: boolean | string;
}



