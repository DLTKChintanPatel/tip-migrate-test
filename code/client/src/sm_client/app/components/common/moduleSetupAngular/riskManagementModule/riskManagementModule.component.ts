// LINT_TAG 93963DF4F34A54B3F8F8C8C12CD926DC09FBD9F4D4F926B098036085F9298E6A
'use strict';
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { RskPwadmin } from "src/sm_client/app/common/dataservice/domain/rskPwadmin.model";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { RiskManagementModuleService } from "./riskManagementModule.service";


@Component({
    selector: 'risk-management-module',
    templateUrl: './riskManagementModule.html'
})
export class RiskManagementModuleComponent {

    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    securityGroup: string;
    selectedModule: string;

    @ViewChild('riskManagementModule') riskManagementModule: ElementRef;
    dataToConvert: string[];
    riskManagement: rskPwadminExtended;

    constructor(private riskManagementModuleService: RiskManagementModuleService, private tipSharedService: TipSharedService) {
        this.name = 'riskManagementModule';
        this.userData = this.tipSharedService.dataService.getUser().getUserData();
        this.vari = this.tipSharedService.dataService.returnLanguage();


        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }

        this.dataToConvert = [
            "modSpecificMotd",
            "allowDocumentCreation",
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
            "allowCaDocumentCreation",
            "alwOverrideCaReq"
        ];
    }

    /*
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'riskManagementModule';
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
            "allowCaDocumentCreation",
            "alwOverrideCaReq"
        ];
    }
    */

    processDataFromResponse(data) {
        this.dataToConvert.forEach(x => {
            if (data.rskPwadmin[x]) {
                data.rskPwadmin[x] = data.rskPwadmin[x] == "T";
            }
        });
        return data;
    }

    processRequestForSave(riskManagement) {
        this.dataToConvert.forEach(x => riskManagement[x] = riskManagement[x] ? "T" : "F");
        if (!riskManagement.securityGroup) {
            riskManagement.securityGroup = this.securityGroup;
        }
        if (!riskManagement.businessUnit) {
            riskManagement.businessUnit = this.userData.businessUnit;
        }
        return riskManagement;
    }

    initializeData() {
        let params: ModuleSetupRequestDTO = {
            securityGroup: this.securityGroup,
            businessUnit: this.userData.businessUnit,
            moduleType: this.selectedModule
        };

        return firstValueFrom(this.riskManagementModuleService.getModuleSetupDataRSK(params)).then(data => {
            if (data && data.rskPwadmin) {
                data =this.processDataFromResponse(data);
                this.riskManagement = data.rskPwadmin;
            }
        });

        
    }

    performUpdate() {

        let params = {
            "rskPwadmin": this.processRequestForSave(this.riskManagement),
        };
        params.rskPwadmin.businessUnit = this.userData.businessUnit;
        params.rskPwadmin.securityGroup = this.securityGroup;

        this.riskManagementModuleService.saveOrUpdateRiskManagementModule(params).subscribe(data => {
            
            if (data /* && data.rskPwadmin todo: check */) {
                hideModal(this.riskManagementModule.nativeElement)
            }
        });
    }

    allowSubscribeAllLoginUpdated() {
        if (this.riskManagement) {
            this.riskManagement.allowSubscribeOwnLogin = this.riskManagement.allowSubscribeAllLogin ? false : this.riskManagement.allowSubscribeOwnLogin;
        }
    }

    allowSubscribeOwnLoginUpdated() {
        if (this.riskManagement) {
            this.riskManagement.allowSubscribeAllLogin = this.riskManagement.allowSubscribeOwnLogin ? false : this.riskManagement.allowSubscribeAllLogin;
        }
    }

    openRiskManagementModule(securityGroup: string, selectedModule: string) {
        this.securityGroup = securityGroup;
        this.selectedModule = selectedModule;
        this.initializeData().then(() => {
            showModal(this.riskManagementModule.nativeElement);
        });
    }
}


export type rskPwadminBooleanKeys = "modSpecificMotd" |
    "allowDocumentCreation" |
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
    "allowCaDocumentCreation" |
    "alwOverrideCaReq";

export interface rskPwadminExtended extends Omit<RskPwadmin, rskPwadminBooleanKeys> {
    modSpecificMotd?: boolean | string;
    allowDocumentCreation?: boolean | string;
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
    allowCaDocumentCreation?: boolean | string;
    alwOverrideCaReq?: boolean | string;
}




