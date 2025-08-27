// LINT_TAG 333A08A1D6C935BFAA45DBF61AC8DD582B69693127F72AD6D851BBDA070B6C5F
'use strict';
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { Enums } from "../../enums-angular";
import { TemperatureControlledInventoryModuleService } from "./temperatureControlledInventoryModule.service";
import { TcmPwadmin } from "src/sm_client/app/common/dataservice/domain/tcmPwadmin.model";
import { TcmPwAdminResponseDTO } from "src/sm_client/app/common/dataservice/dto/tcmPwAdminResponseDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";

@Component({
    selector: 'temperature-controlled-inventory-module',
    templateUrl: './temperatureControlledInventoryModule.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class TemperatureControlledInventoryModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    securityGroup: string;
    selectedModule: string;
    tcmPwadmin: TcmPwadmin = {};
    checkboxFields: CheckboxFieldsType = {};
    @ViewChild('tcmPwadminModule') tcmPwadminModule: ElementRef;
    enums: Enums;

    constructor(private temperatureControlledInventoryModuleService: TemperatureControlledInventoryModuleService, private tipSharedService: TipSharedService) {
        this.name = 'temperatureControlledInventoryModule';
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.enums = new Enums();
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    prepareCheckboxData(): void {
        this.checkboxFields.limitChangeInventoryStatusOnly = this.tcmPwadmin.limitChangeInventoryStatusOnly == 'T' ? true : false;
        this.checkboxFields.allowInventoryRequalification = this.tcmPwadmin.allowInventoryRequalification == 'T' ? true : false;
        this.checkboxFields.allowPreReleaseCheckOut = this.tcmPwadmin.allowPreReleaseCheckOut == 'T' ? true : false;
        this.checkboxFields.allowInventoryItemSplit = this.tcmPwadmin.allowInventoryItemSplit == 'T' ? true : false;
        this.checkboxFields.allowTransAllocLabWork = this.tcmPwadmin.allowTransAllocLabWork == 'T' ? true : false;
        this.checkboxFields.allowEntryShelflifeExpdate = this.tcmPwadmin.allowEntryShelflifeExpdate == 'T' ? true : false;
        this.checkboxFields.allowEntryRemRoomMins = this.tcmPwadmin.allowEntryRemRoomMins == 'T' ? true : false;
        this.checkboxFields.allowAllocatedMaterialMassUpdate = this.tcmPwadmin.allowAllocatedMaterialMassUpdate == 'T' ? true : false;
    }

    initializeData() {
        this.tcmPwadmin = {};
        let params: ModuleSetupRequestDTO = {
            securityGroup: this.securityGroup,
            businessUnit:  this.userData.businessUnit,
            moduleType:    this.selectedModule,
        };
        return firstValueFrom(this.temperatureControlledInventoryModuleService.getModuleSetupData(params)).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.tcmPwadmin = data.tcmPwadmin ?? {};
                if (isNullOrUndefined(this.tcmPwadmin.conditionalFormattingAllowance)) { 
                    this.tcmPwadmin.conditionalFormattingAllowance = 2;
                }
                this.prepareCheckboxData();
            }
        });
    }

    showWarningMessage(keyFori18nTranslation: string) {
        let translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (this.vari[0][translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = this.vari[0][translatedi18nPropertyValue];
        }
        this.tipSharedService.messageDialogBoxService.show(translatedi18nPropertyValue, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    performUpdate() {
        let params: TcmPwAdminResponseDTO = {
            tcmPwadmin:     this.tcmPwadmin,
            securityGroup:  this.securityGroup,
            businessUnit:   this.userData.businessUnit,
        }

        this.temperatureControlledInventoryModuleService.saveOrUpdateTemperatureControlledInventoryModule(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                hideModal(this.tcmPwadminModule.nativeElement);
            }
        });
    }

    checkBoxToggled(dataFieldName: string): void {
        this.tcmPwadmin[dataFieldName] = this.checkboxFields[dataFieldName] ? 'T' : 'F';
    }

    openTemperatureControlledInventoryModule(securityGroup: string, selectedModule: string): void {
        this.securityGroup = securityGroup;
        this.selectedModule = selectedModule;
        this.initializeData().then(() => {
            showModal(this.tcmPwadminModule.nativeElement);
        });
    }

}

type CheckboxFieldsType = {
    limitChangeInventoryStatusOnly?: boolean;
    allowInventoryRequalification?: boolean;
    allowPreReleaseCheckOut?: boolean;
    allowInventoryItemSplit?: boolean;
    allowTransAllocLabWork?: boolean;
    allowEntryShelflifeExpdate?: boolean;
    allowEntryRemRoomMins?: boolean;
    allowAllocatedMaterialMassUpdate?: boolean;
}
