// LINT_TAG 333A08A1D6C935BFAA45DBF61AC8DD582B69693127F72AD6D851BBDA070B6C5F
'use strict';
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TrainingManagementModuleService } from "./trainingManagementModule.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { SaveTrainingManagementModuleDTO } from "src/sm_client/app/common/dataservice/dto/saveTrainingManagementModuleDTO.model";
import { TmPwadmin } from "src/sm_client/app/common/dataservice/domain/tmPwadmin.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";

@Component({
    selector: 'training-management-module',
    templateUrl: './trainingManagementModule.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class TrainingManagementModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    securityGroup: string;
    selectedModule: string;
    trainingManagement: TmPwadmin = {};
    checkboxFields: CheckboxFieldsType = {};
    @ViewChild('trainingManagementModule') trainingManagementModule: ElementRef;

    constructor(private trainingManagementModuleService: TrainingManagementModuleService, private tipSharedService: TipSharedService) {
        this.name = 'trainingManagementModule';
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    prepareCheckboxData(): void {
        this.checkboxFields.modSpecificMotd = this.trainingManagement.modSpecificMotd == 'T' ? true : false;
        this.checkboxFields.modSpecificHlp = this.trainingManagement.modSpecificHlp == 'T' ? true : false;
        this.checkboxFields.editInstructorInfo = this.trainingManagement.editInstructorInfo == 'T' ? true : false;
        this.checkboxFields.removePersonnelFromSchedule = this.trainingManagement.removePersonnelFromSchedule == 'T' ? true : false;
        this.checkboxFields.editScaFields = this.trainingManagement.editScaFields == 'T' ? true : false;
        this.checkboxFields.editReasonForAbsence = this.trainingManagement.editReasonForAbsence == 'T' ? true : false;
        this.checkboxFields.alwSkillValidationOverride = this.trainingManagement.alwSkillValidationOverride == 'T' ? true : false;
    }

    initializeData() {
        let params: ModuleSetupRequestDTO = {
            securityGroup:  this.securityGroup,
            businessUnit:   this.userData.businessUnit,
            moduleType:     this.selectedModule,
        }
        return firstValueFrom(this.trainingManagementModuleService.getModuleSetupData(params)).then(data => {
            if (data) {
                this.trainingManagement = data.tmPwAdmin ?? {};
                if (isNullOrUndefined(this.trainingManagement.personnelAccess)) { 
                    this.trainingManagement.personnelAccess = 2;
                }
                this.prepareCheckboxData();
            }
        });
    }

    performUpdate() {
        let params: SaveTrainingManagementModuleDTO = {
            tmPwAdmin: this.trainingManagement,
        }
        params.tmPwAdmin.businessUnit = this.userData.businessUnit;
        params.tmPwAdmin.securityGroup = this.securityGroup;

        this.trainingManagementModuleService.saveOrUpdateTrainingManagementModule(params).subscribe(data => {
            if (data && data.tmPwAdmin) {
                hideModal(this.trainingManagementModule.nativeElement);
            }
        });
    }

    checkBoxToggled(dataFieldName: string): void {
        this.trainingManagement[dataFieldName] = this.checkboxFields[dataFieldName] ? 'T' : 'F';
    }

    openTrainingManagementModule(securityGroup: string, selectedModule: string): void {
        this.securityGroup = securityGroup;
        this.selectedModule = selectedModule;
        this.initializeData().then(() => {
            showModal(this.trainingManagementModule.nativeElement);
        });
    }

}

type CheckboxFieldsType = {
    modSpecificMotd?: boolean;
    modSpecificHlp?: boolean;
    editInstructorInfo?: boolean;
    removePersonnelFromSchedule?: boolean;
    editScaFields?: boolean;
    editReasonForAbsence?: boolean;
    alwSkillValidationOverride?: boolean;
}// Missing CommonModule export
