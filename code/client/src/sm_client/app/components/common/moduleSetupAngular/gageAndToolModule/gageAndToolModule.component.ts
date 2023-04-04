// LINT_TAG A710EC41B9B764196A5A9085A945CE36963781CC35789F794D688CD64207FAE7
'use strict';

import { Component, Input } from "@angular/core";
import lodash from "lodash";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GtPwadmin } from "src/sm_client/app/common/dataservice/domain/gtPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GageAndToolModuleService } from "./gageAndToolModule.service";

export type gtPwadminKeys = 'allowCalibrationInspection' |
    'allowEditCalPf' |
    'allowEditClosedPm' |
    'allowEditDueDate' |
    'allowEditInvLastAccounted' |
    'allowEditRecalcDueDate' |
    'allowEditViewTransaction' |
    'allowMaintainRecalcStatus' |
    'allowPreventMaint' |
    'allowPrintCert' |
    'allowSubToolDeletion' |
    'allowToolTypeTransfer' |
    'alwRvrsRvsCal' |
    'alwRvrsRvsPm' |
    'editClosedCal' |
    'editContractFields' |
    'editInventoryFields' |
    'insertCriteria' |
    'limitRepairToCurrGtype' |
    'modSpecificHlp' |
    'modSpecificMotd' |
    'stkRoomChecking';

export interface gtPwadminExtended extends Omit<GtPwadmin, gtPwadminKeys> {
    allowCalibrationInspection?: boolean | string;
    allowEditCalPf?: boolean | string;
    allowEditClosedPm?: boolean | string;
    allowEditDueDate?: boolean | string;
    allowEditInvLastAccounted?: boolean | string;
    allowEditRecalcDueDate?: boolean | string;
    allowEditViewTransaction?: boolean | string;
    allowMaintainRecalcStatus?: boolean | string;
    allowPreventMaint?: boolean | string;
    allowPrintCert?: boolean | string;
    allowSubToolDeletion?: boolean | string;
    allowToolTypeTransfer?: boolean | string;
    alwRvrsRvsCal?: boolean | string;
    alwRvrsRvsPm?: boolean | string;
    editClosedCal?: boolean | string;
    editContractFields?: boolean | string;
    editInventoryFields?: boolean | string;
    insertCriteria?: boolean | string;
    limitRepairToCurrGtype?: boolean | string;
    modSpecificHlp?: boolean | string;
    modSpecificMotd?: boolean | string;
    stkRoomChecking?: boolean | string;
}


@Component({
    selector: 'gage-and-tool-module',
    templateUrl: './gageAndToolModule.html'
})

export class GageAndToolModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    dataService: AngularDataService;
    gageAndToolModuleService: GageAndToolModuleService;
    gageAndTool: gtPwadminExtended;

    constructor(angularDataService: AngularDataService,
        gageAndToolModuleService: GageAndToolModuleService) {
        this.name = 'gageAndToolModule';
        this.dataService = angularDataService;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.gageAndToolModuleService = gageAndToolModuleService;

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    /*
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'gageAndToolModule';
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
        data.gtPwadmin.allowCalibrationInspection = data.gtPwadmin.allowCalibrationInspection == 'T' ? true : false;
        data.gtPwadmin.allowEditCalPf = data.gtPwadmin.allowEditCalPf == 'T' ? true : false;
        data.gtPwadmin.allowEditClosedPm = data.gtPwadmin.allowEditClosedPm == 'T' ? true : false;
        data.gtPwadmin.allowEditDueDate = data.gtPwadmin.allowEditDueDate == 'T' ? true : false;
        data.gtPwadmin.allowEditInvLastAccounted = data.gtPwadmin.allowEditInvLastAccounted == 'T' ? true : false;
        data.gtPwadmin.allowEditRecalcDueDate = data.gtPwadmin.allowEditRecalcDueDate == 'T' ? true : false;
        data.gtPwadmin.allowEditViewTransaction = data.gtPwadmin.allowEditViewTransaction == 'T' ? true : false;
        data.gtPwadmin.allowMaintainRecalcStatus = data.gtPwadmin.allowMaintainRecalcStatus == 'F' ? false : true;
        data.gtPwadmin.allowPreventMaint = data.gtPwadmin.allowPreventMaint == 'T' ? true : false;
        data.gtPwadmin.allowPrintCert = data.gtPwadmin.allowPrintCert == 'T' ? true : false;
        data.gtPwadmin.alwRvrsRvsCal = data.gtPwadmin.alwRvrsRvsCal == 'T' ? true : false;
        data.gtPwadmin.alwRvrsRvsPm = data.gtPwadmin.alwRvrsRvsPm == 'T' ? true : false;
        data.gtPwadmin.allowSubToolDeletion = data.gtPwadmin.allowSubToolDeletion == 'T' ? true : false;
        data.gtPwadmin.allowToolTypeTransfer = data.gtPwadmin.allowToolTypeTransfer == 'T' ? true : false;
        data.gtPwadmin.editClosedCal = data.gtPwadmin.editClosedCal == 'T' ? true : false;
        data.gtPwadmin.editContractFields = data.gtPwadmin.editContractFields == 'T' ? true : false;
        data.gtPwadmin.editInventoryFields = data.gtPwadmin.editInventoryFields == 'T' ? true : false;
        data.gtPwadmin.insertCriteria = data.gtPwadmin.insertCriteria == 'T' ? true : false;
        data.gtPwadmin.limitRepairToCurrGtype = data.gtPwadmin.limitRepairToCurrGtype == 'T' ? true : false;
        data.gtPwadmin.modSpecificHlp = data.gtPwadmin.modSpecificHlp == 'T' ? true : false;
        data.gtPwadmin.modSpecificMotd = data.gtPwadmin.modSpecificMotd == 'F' ? false : true;
        data.gtPwadmin.stkRoomChecking = data.gtPwadmin.stkRoomChecking == 'T' ? true : false;
        return data;
    }

    processRequestForSave(gageAndTool) {
        gageAndTool.allowCalibrationInspection = gageAndTool.allowCalibrationInspection == true ? 'T' : 'F';
        gageAndTool.allowEditCalPf = gageAndTool.allowEditCalPf == true ? 'T' : 'F';
        gageAndTool.allowEditClosedPm = gageAndTool.allowEditClosedPm == true ? 'T' : 'F';
        gageAndTool.allowEditDueDate = gageAndTool.allowEditDueDate == true ? 'T' : 'F';
        gageAndTool.allowEditInvLastAccounted = gageAndTool.allowEditInvLastAccounted == true ? 'T' : 'F';
        gageAndTool.allowEditRecalcDueDate = gageAndTool.allowEditRecalcDueDate == true ? 'T' : 'F';
        gageAndTool.allowEditViewTransaction = gageAndTool.allowEditViewTransaction == true ? 'T' : 'F';
        gageAndTool.allowMaintainRecalcStatus = gageAndTool.allowMaintainRecalcStatus == true ? 'T' : 'F';
        gageAndTool.allowPreventMaint = gageAndTool.allowPreventMaint == true ? 'T' : 'F';
        gageAndTool.allowPrintCert = gageAndTool.allowPrintCert == true ? 'T' : 'F';
        gageAndTool.alwRvrsRvsCal = gageAndTool.alwRvrsRvsCal == true ? 'T' : 'F';
        gageAndTool.alwRvrsRvsPm = gageAndTool.alwRvrsRvsPm == true ? 'T' : 'F';
        gageAndTool.allowSubToolDeletion = gageAndTool.allowSubToolDeletion == true ? 'T' : 'F';
        gageAndTool.allowToolTypeTransfer = gageAndTool.allowToolTypeTransfer == true ? 'T' : 'F';
        gageAndTool.editClosedCal = gageAndTool.editClosedCal == true ? 'T' : 'F';
        gageAndTool.editContractFields = gageAndTool.editContractFields == true ? 'T' : 'F';
        gageAndTool.editInventoryFields = gageAndTool.editInventoryFields == true ? 'T' : 'F';
        gageAndTool.insertCriteria = gageAndTool.insertCriteria == true ? 'T' : 'F';
        gageAndTool.limitRepairToCurrGtype = gageAndTool.limitRepairToCurrGtype == true ? 'T' : 'F';
        gageAndTool.modSpecificHlp = gageAndTool.modSpecificHlp == true ? 'T' : 'F';
        gageAndTool.modSpecificMotd = gageAndTool.modSpecificMotd == true ? 'T' : 'F';
        gageAndTool.stkRoomChecking = gageAndTool.stkRoomChecking == true ? 'T' : 'F';

        if (!gageAndTool.businessUnit) gageAndTool.businessUnit = this.userData.businessUnit;
        return gageAndTool;
    }

    initializeData() {
        this.gageAndTool = {};
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.parentScope.domain.currentSelectedModule,
            "acGtsn": this.parentScope.domain.gtTool.menuGtAccessRecord.acGtsn
        };

        /*
        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.gtPwadmin = data.gtPwadmin;
                data = this.processDataFromResponse(data);
                self.gageAndTool = data.gtPwadmin;
                angular.element("#gageAndToolModule").modal("show");
            }
        });
        */

        this.gageAndToolModuleService.getModuleSetupDataForGT(params).subscribe(data => {
            if (data) {
                data.gtPwadmin = data.gtPwadmin;
                data = this.processDataFromResponse(data);
                this.gageAndTool = data.gtPwadmin;
                //angular.element("#gageAndToolModule").modal("show");
                showModal("#gageAndToolModule");
            }
        });

    }

    performUpdate() {
        let requestgageAndTool = this.processRequestForSave(lodash.cloneDeep(this.gageAndTool));
        let params = {
            "gtPwadmin": requestgageAndTool,
            "acGtsn": this.parentScope.domain.gtTool.menuGtAccessRecord.acGtsn
        };

        /*
        this.dataService.saveOrUpdateGageAndToolModule(params).then(result => {
            let data = result.data;
            if (data && data.gtPwadmin) {
                angular.element('#gageAndToolModule').modal('hide');
            }
        });
        */
        this.gageAndToolModuleService.saveOrUpdateGageAndToolModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal('#gageAndToolModule');
                }
            });

    }

    checkAndOrChangeAllowEditRecalcDueDate() {
        let isAllowMaintainRecalcStatusChangingToFalse = this.gageAndTool.allowMaintainRecalcStatus;
        // When ng-Click on checkbox is called, the previous value still persists.
        // So, when ALLOW_USER_TO_MAINTAIN_GT_MASTER_WITH_RECALCULATE_CALIBRATION_DUE_TOOL_STATUS
        // checkbox is clicked to uncheck the box, it's value is still true.
        if (isAllowMaintainRecalcStatusChangingToFalse) {
            this.gageAndTool.allowEditRecalcDueDate = false;
        }
    }


    openGageAndToolModule(param) {
        this.parentScope = param;
        this.initializeData();
    }

}


