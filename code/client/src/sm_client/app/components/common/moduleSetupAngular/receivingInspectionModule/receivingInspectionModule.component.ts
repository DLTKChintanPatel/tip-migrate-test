// LINT_TAG 34E14BCB878B80812DB51CA4ED988ECDBD075E77E479C8C8CA7EF062CA4A0A4B
'use strict';

import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { ReceivingInspectionModuleService } from "./receivingInspectionModule.service";
import { RiPwadmin } from "c:/TipGit/iframe_angular/src/sm_client/app/common/dataservice/domain/riPwadmin.model";

@Component({
    selector: 'receiving-inspection-module',
    templateUrl: './receivingInspectionModule.html'
})
export class ReceivingInspectionModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    securityGroup: string;
    selectedModule: string;

    @ViewChild('receivingInspectionModule') receivingInspectionModule: ElementRef;
    receivingInspection: riPwadminExtended;


    constructor(private receivingInspectionModuleService: ReceivingInspectionModuleService,
        private tipSharedService: TipSharedService) {
        this.name = 'receivingInspectionModule';
        this.userData = this.tipSharedService.dataService.getUser().getUserData();
        this.vari = this.tipSharedService.dataService.returnLanguage();


        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    /*
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'receivingInspectionModule';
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

    editClosedInspChanged() {
        let that = this;
        if (!that.receivingInspection.editClosedInsp) {
            that.receivingInspection.editClosedQty = false;
            that.receivingInspection.editClosedSerial = false;
        }
    }

    processDataFromResponse(data) {
        data.riPwadmin.allowAddRemoveClause = data.riPwadmin.allowAddRemoveClause == 'T' ? true : false;
        data.riPwadmin.allowCheckFaiRecComplete = data.riPwadmin.allowCheckFaiRecComplete == 'T' ? true : false;
        data.riPwadmin.allowConfigCreate = data.riPwadmin.allowConfigCreate == 'T' ? true : false;
        data.riPwadmin.allowConfigUpdate = data.riPwadmin.allowConfigUpdate == 'T' ? true : false;
        data.riPwadmin.allowDestroy = data.riPwadmin.allowDestroy == 'T' ? true : false;
        data.riPwadmin.allowEditKeyData = data.riPwadmin.allowEditKeyData == 'T' ? true : false;
        data.riPwadmin.allowMassUpdateMaster = data.riPwadmin.allowMassUpdateMaster == 'T' ? true : false;
        data.riPwadmin.allowNcr = data.riPwadmin.allowNcr == 'T' ? true : false;
        data.riPwadmin.allowReprocessAutomation = data.riPwadmin.allowReprocessAutomation == 'T' ? true : false;
        data.riPwadmin.allowRtv = data.riPwadmin.allowRtv == 'T' ? true : false;
        data.riPwadmin.allowScrap = data.riPwadmin.allowScrap == 'T' ? true : false;
        data.riPwadmin.allowViewEditInspections = data.riPwadmin.allowViewEditInspections == 'T' ? true : false;
        data.riPwadmin.alwInspReverse = data.riPwadmin.alwInspReverse == 'T' ? true : false;
        data.riPwadmin.editClosedInsp = data.riPwadmin.editClosedInsp == 'T' ? true : false;
        data.riPwadmin.editClosedQty = data.riPwadmin.editClosedQty == 'T' ? true : false;
        data.riPwadmin.editClosedSerial = data.riPwadmin.editClosedSerial == 'T' ? true : false;
        data.riPwadmin.editQtysOnMaint = data.riPwadmin.editQtysOnMaint == 'T' ? true : false;
        data.riPwadmin.insertCriteria = data.riPwadmin.insertCriteria == 'T' ? true : false;
        data.riPwadmin.modSpecificHlp = data.riPwadmin.modSpecificHlp == 'T' ? true : false;
        data.riPwadmin.modSpecificMotd = data.riPwadmin.modSpecificMotd == 'T' ? true : false;
        data.riPwadmin.recordSourceInsp = data.riPwadmin.recordSourceInsp == 'T' ? true : false;
        data.riPwadmin.useTemplates = data.riPwadmin.useTemplates == 'T' ? true : false;
        data.riPwadmin.allowRiCriteriaImport = data.riPwadmin.allowRiCriteriaImport == 'T' ? true : false;
        data.riPwadmin.allowRiResultsImport = data.riPwadmin.allowRiResultsImport == 'T' ? true : false;
        data.riPwadmin.allowMassUpdateRi = data.riPwadmin.allowMassUpdateRi == 'T' ? true : false;
        data.riPwadmin.alwApproveInsp = data.riPwadmin.alwApproveInsp == 'T' ? true : false;
        data.riPwadmin.alwUnapproveInsp = data.riPwadmin.alwUnapproveInsp == 'T' ? true : false;
        data.riPwadmin.allowUserToEditSrcInsp = data.riPwadmin.allowUserToEditSrcInsp === 'T' ? true : false;
        return data;
    }

    processRequestForSave(receivingInspection) {
        receivingInspection.modSpecificHlp = receivingInspection.modSpecificHlp == true ? 'T' : 'F';
        receivingInspection.modSpecificMotd = receivingInspection.modSpecificMotd == true ? 'T' : 'F';
        receivingInspection.editClosedInsp = receivingInspection.editClosedInsp == true ? 'T' : 'F';
        receivingInspection.recordSourceInsp = receivingInspection.recordSourceInsp == true ? 'T' : 'F';
        receivingInspection.editClosedQty = receivingInspection.editClosedQty == true ? 'T' : 'F';
        receivingInspection.editClosedSerial = receivingInspection.editClosedSerial == true ? 'T' : 'F';
        receivingInspection.alwInspReverse = receivingInspection.alwInspReverse == true ? 'T' : 'F';
        receivingInspection.allowRtv = receivingInspection.allowRtv == true ? 'T' : 'F';
        receivingInspection.allowScrap = receivingInspection.allowScrap == true ? 'T' : 'F';
        receivingInspection.editQtysOnMaint = receivingInspection.editQtysOnMaint == true ? 'T' : 'F';
        receivingInspection.allowEditKeyData = receivingInspection.allowEditKeyData == true ? 'T' : 'F';
        receivingInspection.insertCriteria = receivingInspection.insertCriteria == true ? 'T' : 'F';
        receivingInspection.allowMassUpdateMaster = receivingInspection.allowMassUpdateMaster == true ? 'T' : 'F';
        receivingInspection.allowAddRemoveClause = receivingInspection.allowAddRemoveClause == true ? 'T' : 'F';
        receivingInspection.useTemplates = receivingInspection.useTemplates == true ? 'T' : 'F';
        receivingInspection.allowDestroy = receivingInspection.allowDestroy == true ? 'T' : 'F';
        receivingInspection.allowReprocessAutomation = receivingInspection.allowReprocessAutomation == true ? 'T' : 'F';
        receivingInspection.allowNcr = receivingInspection.allowNcr == true ? 'T' : 'F';
        receivingInspection.allowViewEditInspections = receivingInspection.allowViewEditInspections == true ? 'T' : 'F';
        receivingInspection.allowConfigUpdate = receivingInspection.allowConfigUpdate == true ? 'T' : 'F';
        receivingInspection.allowCheckFaiRecComplete = receivingInspection.allowCheckFaiRecComplete == true ? 'T' : 'F';
        receivingInspection.allowConfigCreate = receivingInspection.allowConfigCreate == true ? 'T' : 'F';
        receivingInspection.allowRiCriteriaImport = receivingInspection.allowRiCriteriaImport == true ? 'T' : 'F';
        receivingInspection.allowRiResultsImport = receivingInspection.allowRiResultsImport == true ? 'T' : 'F';
        receivingInspection.allowMassUpdateRi = receivingInspection.allowMassUpdateRi == true ? 'T' : 'F';
        receivingInspection.alwApproveInsp = receivingInspection.alwApproveInsp == true ? 'T' : 'F';
        receivingInspection.alwUnapproveInsp = receivingInspection.alwUnapproveInsp == true ? 'T' : 'F';
        if (!receivingInspection.securityGroup) receivingInspection.securityGroup = this.securityGroup;
        if (!receivingInspection.businessUnit) receivingInspection.businessUnit = this.userData.businessUnit;
        receivingInspection.allowUserToEditSrcInsp = receivingInspection.allowUserToEditSrcInsp == true ? 'T' : 'F';
        return receivingInspection;
    }

    initializeData() {

        let params = {
            "securityGroup": this.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": this.selectedModule
        };


        return firstValueFrom(this.receivingInspectionModuleService.getModuleSetupDataForRI(params)).then(data => {
            if (data) {
                data.riPwadmin = data.riPwadmin;
                data = this.processDataFromResponse(data);
                this.receivingInspection = data.riPwadmin;

            }
        });

        /*
        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.riPwadmin = data.riPwadmin;
                data = this.processDataFromResponse(data);
                self.receivingInspection = data.riPwadmin;
                angular.element("#receivingInspectionModule").modal("show");
            }
        });
        */
    }

    performUpdate() {
        let requestreceivingInspection = this.processRequestForSave(lodash.cloneDeep(this.receivingInspection));
        let params = {
            "riPwadmin": requestreceivingInspection
        };

        this.receivingInspectionModuleService.saveOrUpdateReceivingInspectionModule(params).subscribe(data => {
            
            if (data  /* && data.riPwadmin todo: check   */) {
                hideModal(this.receivingInspectionModule.nativeElement);
            }
        });
    }

    openReceivingInspectionModule(securityGroup: string, selectedModule: string): void {
        this.securityGroup = securityGroup;
        this.selectedModule = selectedModule;
        this.initializeData().then(() => {
            showModal(this.receivingInspectionModule.nativeElement);
        });
    }

}

export type riPwadminBooleanKeys = 'allowAddRemoveClause' |
    'allowCheckFaiRecComplete' |
    'allowConfigCreate' |
    'allowConfigUpdate' |
    'allowDestroy' |
    'allowEditKeyData' |
    'allowMassUpdateMaster' |
    'allowMassUpdateRi' |
    'allowNcr' |
    'allowReprocessAutomation' |
    'allowRiCriteriaImport' |
    'allowRiResultsImport' |
    'allowRtv' |
    'allowScrap' |
    'allowUserToEditSrcInsp' |
    'allowViewEditInspections' |
    'alwApproveInsp' |
    'alwInspReverse' |
    'alwUnapproveInsp' |
    'editClosedInsp' |
    'editClosedQty' |
    'editClosedSerial' |
    'editQtysOnMaint' |
    'insertCriteria' |
    'modSpecificHlp' |
    'modSpecificMotd' |
    'recordSourceInsp' |
    'useTemplates';

export interface riPwadminExtended extends Omit<RiPwadmin, riPwadminBooleanKeys> {
    allowAddRemoveClause?: boolean | string;
    allowCheckFaiRecComplete?: boolean | string;
    allowConfigCreate?: boolean | string;
    allowConfigUpdate?: boolean | string;
    allowDestroy?: boolean | string;
    allowEditKeyData?: boolean | string;
    allowMassUpdateMaster?: boolean | string;
    allowMassUpdateRi?: boolean | string;
    allowNcr?: boolean | string;
    allowReprocessAutomation?: boolean | string;
    allowRiCriteriaImport?: boolean | string;
    allowRiResultsImport?: boolean | string;
    allowRtv?: boolean | string;
    allowScrap?: boolean | string;
    allowUserToEditSrcInsp?: boolean | string;
    allowViewEditInspections?: boolean | string;
    alwApproveInsp?: boolean | string;
    alwInspReverse?: boolean | string;
    alwUnapproveInsp?: boolean | string;
    editClosedInsp?: boolean | string;
    editClosedQty?: boolean | string;
    editClosedSerial?: boolean | string;
    editQtysOnMaint?: boolean | string;
    insertCriteria?: boolean | string;
    modSpecificHlp?: boolean | string;
    modSpecificMotd?: boolean | string;
    recordSourceInsp?: boolean | string;
    useTemplates?: boolean | string;
}

