// LINT_TAG 4760E87FF6FBF379DE5679D0F51010D380C1AF03AED91730AAFE6DA6A12DD8D7
'use strict';

import { Component, Input } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CmPwadmin } from "src/sm_client/app/common/dataservice/domain/cmPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { ChangeManagementModuleService } from "./changeManagementModule.service";
import { MESSAGE_DIALOG_BOX } from "../../enums-angular";

export type cmPwadminBooleanKeys = "modSpecificMotd" |
    "allowDocumentCreation" |
    "allowCaDocumentCreation" |
    "allowApprGroupAdd" |
    "apprOverride" |
    "alwReassign" |
    "alwReverseRevisionOther" |
    "alwReverseRevisionClose" |
    "allowProcNew" |
    "allowProcWp" |
    "allowProcWcl" |
    "allowSubscribeOwnLogin" |
    "allowSubscribeAllLogin" |
    "allowReassignEmailCc";

export interface cmPwadminExtended extends Omit<CmPwadmin, cmPwadminBooleanKeys> {
    allowDocumentCreation?: boolean | string;
    allowCaDocumentCreation?: boolean | string;
    allowApprGroupAdd?: boolean | string;
    apprOverride?: boolean | string;
    alwReassign?: boolean | string;
    alwReverseRevisionOther?: boolean | string;
    alwReverseRevisionClose?: boolean | string;
    allowProcNew?: boolean | string;
    allowProcWp?: boolean | string;
    allowProcWcl?: boolean | string;
    allowSubscribeOwnLogin?: boolean | string;
    allowSubscribeAllLogin?: boolean | string;
    allowReassignEmailCc?: boolean | string;
    modSpecificMotd?: boolean | string;
}

@Component({
    selector: 'change-management-module',
    templateUrl: './changeManagementModule.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class ChangeManagementModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parantScope: any;
    angularDataService: AngularDataService;
    changeManagementModuleService: ChangeManagementModuleService;
    dataToConvert: string[];
    parentScope: any;
    changeManagement: cmPwadminExtended;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(changeManagementModuleService: ChangeManagementModuleService,
        angularDataService: AngularDataService,
        messageDialogBoxService: MessageDialogBoxService) {
        this.name = 'changeManagementModule';
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.changeManagementModuleService = changeManagementModuleService;
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
        this.dataToConvert = [
            "modSpecificMotd",
            "allowDocumentCreation",
            "allowCaDocumentCreation",
            "allowApprGroupAdd",
            "apprOverride",
            "alwReassign",
            "alwReverseRevisionOther",
            "alwReverseRevisionClose",
            "allowProcNew",
            "allowProcWp",
            "allowProcWcl",
            "allowSubscribeOwnLogin",
            "allowSubscribeAllLogin",
            "allowReassignEmailCc"
        ];
    }

    processDataFromResponse(data) {
        if (data && data.cmPwadmin) {
            this.dataToConvert.forEach(x => data.cmPwadmin[x] = data.cmPwadmin[x] == "T");
        }
        return data;
    }

    processRequestForSave(changeManagement) {
        this.dataToConvert.forEach(x => changeManagement[x] = changeManagement[x] ? "T" : "F");
        if (!changeManagement.securityGroup) {
            changeManagement.securityGroup = this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup;
        }
        if (!changeManagement.businessUnit) {
            changeManagement.businessUnit = this.userData.businessUnit;
        }
        return changeManagement;
    }

    initializeData(): void {
        let params = {
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType":    this.parentScope.domain.currentSelectedModule
        };

        this.changeManagementModuleService.getModuleSetupDataForCM(params).subscribe(data => {
            console.log('data: '+data);
            if (data) {
                if (data.message) {
                    this.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    data = this.processDataFromResponse(data);
                    this.changeManagement = data.cmPwadmin;
                    showModal('#changeManagementModule');
                }
            }
        });
    }

    performUpdate() {
        let params = {
            "cmPwadmin": this.processRequestForSave(lodash.cloneDeep(this.changeManagement)),
            "businessUnit": this.userData.businessUnit
        };
        this.changeManagementModuleService.saveOrUpdateChangeManagementModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal('#changeManagementModule');
                }
            });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.changeManagement) {
            this.changeManagement.allowSubscribeOwnLogin = this.changeManagement.allowSubscribeAllLogin ? false : this.changeManagement.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.changeManagement) {
            this.changeManagement.allowSubscribeAllLogin = this.changeManagement.allowSubscribeOwnLogin ? false : this.changeManagement.allowSubscribeAllLogin;
        }
    }

    openChangeManagementModule(param) {
        this.parentScope = param;
        this.initializeData();
    }
}

