// LINT_TAG 333A08A1D6C935BFAA45DBF61AC8DD582B69693127F72AD6D851BBDA070B6C5F
'use strict';
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatisticalProcessControlModuleService } from "./statisticalProcessControlModule.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { SaveStatisticalProcessControlModuleDTO } from "src/sm_client/app/common/dataservice/dto/saveStatisticalProcessControlModuleDTO.model";
import { SpcPwadmin } from "src/sm_client/app/common/dataservice/domain/spcPwadmin.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { Enums, MESSAGE_DIALOG_BOX } from "../../enums-angular";

@Component({
    selector: 'statistical-process-control-module',
    templateUrl: './statisticalProcessControlModule.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class StatisticalProcessControlModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    securityGroup: string;
    selectedModule: string;
    statisticalProcessControl: SpcPwadmin = {};
    checkboxFields: CheckboxFieldsType = {};
    @ViewChild('statisticalProcessControlModule') statisticalProcessControlModule: ElementRef;

    constructor(private statisticalProcessControlModuleService: StatisticalProcessControlModuleService, private tipSharedService: TipSharedService) {
        this.name = 'statisticalProcessControlModule';
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    prepareCheckboxData(): void {
        this.checkboxFields.modSpecificMotd = this.statisticalProcessControl.modSpecificMotd == 'T' ? true : false;
    }

    initializeData() {
        let params: ModuleSetupRequestDTO = {
            securityGroup:  this.securityGroup,
            businessUnit:   this.userData.businessUnit,
            moduleType:     this.selectedModule,
        }
        return firstValueFrom(this.statisticalProcessControlModuleService.getModuleSetupData(params)).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data) {
                this.statisticalProcessControl = data.spcPwadmin ?? {};
                this.prepareCheckboxData();
            }
        });
    }

    performUpdate() {
        let params: SaveStatisticalProcessControlModuleDTO = {
            spcPwadmin: this.statisticalProcessControl,
        }
        params.spcPwadmin.businessUnit = this.userData.businessUnit;
        params.spcPwadmin.securityGroup = this.securityGroup;

        this.statisticalProcessControlModuleService.saveOrUpdateStatisticalProcessControlModule(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data && data.spcPwadmin) {
                hideModal(this.statisticalProcessControlModule.nativeElement);
            }
        });
    }

    showWarningMessage(keyFori18nTranslation) {
        let translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (this.vari[0][translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = this.vari[0][translatedi18nPropertyValue];
        }
        this.tipSharedService.messageDialogBoxService.show(translatedi18nPropertyValue, MESSAGE_DIALOG_BOX.OK);
    }

    checkBoxToggled(dataFieldName: string): void {
        this.statisticalProcessControl[dataFieldName] = this.checkboxFields[dataFieldName] ? 'T' : 'F';
    }

    openStatisticalProcessControlModule(securityGroup: string, selectedModule: string): void {
        this.securityGroup = securityGroup;
        this.selectedModule = selectedModule;
        this.initializeData().then(() => {
            showModal(this.statisticalProcessControlModule.nativeElement);
        });
    }

}

type CheckboxFieldsType = {
    modSpecificMotd?: boolean;
}// Missing CommonModule export
