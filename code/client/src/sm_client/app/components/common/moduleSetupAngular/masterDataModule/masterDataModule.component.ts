// LINT_TAG AD627CD2B34C0575429DED864262C65EF7CBE9C03C1841E34ACCE37F557FEC73
'use strict';

import { Component, Input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MdPwadmin } from "src/sm_client/app/common/dataservice/domain/mdPwadmin.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { MasterDataModuleService } from "./masterDataModule.service";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { MdPwadminResponseDTO } from "src/sm_client/app/common/dataservice/dto/mdPwadminResponseDTO.model";

export type mdPwadminBooleanKeys = 'alwManageHostRouting';

export interface mdPwadminExtended extends Omit<MdPwadmin, mdPwadminBooleanKeys> {
    alwManageHostRouting?: boolean | string;
}

@Component({
    selector: 'master-data-module',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    templateUrl: './masterDataModule.html'
})
export class MasterDataModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    parentScope: any;
    angularDataService: AngularDataService;
    masterDataModuleService: MasterDataModuleService;
    accessControl: mdPwadminExtended;

    constructor(angularDataService: AngularDataService,
        masterDataModuleService: MasterDataModuleService) {
        this.name = 'masterDataModule';
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.masterDataModuleService = masterDataModuleService;

        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    

    initializeData(): void {
        let params: ModuleSetupRequestDTO = {
            "securityGroup":this. parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit,
            "moduleType": 'MD'
        };

        this.masterDataModuleService.getModuleSetupDataForMD(params).subscribe(data => {
            if (data) {
                this.accessControl = data.mdPwadmin;
                this.accessControl.alwManageHostRouting = data.mdPwadmin.alwManageHostRouting == 'T' ? true : false;
                
            }
        });
    }

    performUpdate(): void {
        let params: MdPwadminResponseDTO = {
            "mdPwadmin": {
                "mdPwadminPk": this.accessControl.mdPwadminPk,
                "alwManageHostRouting": this.accessControl.alwManageHostRouting == true ? 'T' : 'F',
            },
            "securityGroup": this.parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "businessUnit": this.userData.businessUnit
        };
        this.masterDataModuleService.saveOrUpdatemasterDataModule(params)
            .subscribe(data => {
                if (data) {
                    hideModal("#masterDataModule");
                }
            });
    }

    openMasterDataModule(param):void {
        this.parentScope = param;
        showModal("#masterDataModule");
        this.initializeData();
    }
}

