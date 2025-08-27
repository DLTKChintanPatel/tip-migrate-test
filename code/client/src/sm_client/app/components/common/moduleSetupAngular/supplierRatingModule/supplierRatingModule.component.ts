// LINT_TAG 333A08A1D6C935BFAA45DBF61AC8DD582B69693127F72AD6D851BBDA070B6C5F
'use strict';
import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { SupplierRatingModuleService } from "./supplierRatingModule.service";
import { SrPwadmin } from "src/sm_client/app/common/dataservice/domain/srPwadmin.model";
import { SaveSupplierRatingModuleDTO } from "src/sm_client/app/common/dataservice/dto/saveSupplierRatingModuleDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";

@Component({
    selector: 'supplier-rating-module',
    templateUrl: './supplierRatingModule.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class SupplierRatingModuleComponent {
    @Input() lang: any;
    userData: any;
    vari: any;
    viewOnlyUser: boolean;
    name: string;
    securityGroup: string;
    selectedModule: string;
    supplierRating: SrPwadmin = {};
    checkboxFields: CheckboxFieldsType = {};
    @ViewChild('supplierRatingModule') supplierRatingModule: ElementRef;

    constructor(private supplierRatingModuleService: SupplierRatingModuleService, private tipSharedService: TipSharedService) {
        this.name = 'supplierRatingModule';
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    prepareCheckboxData(): void {
        this.checkboxFields.modSpecificMotd = this.supplierRating.modSpecificMotd == 'T' ? true : false;
    }

    initializeData() {
        let params: ModuleSetupRequestDTO = {
            securityGroup:  this.securityGroup,
            businessUnit:   this.userData.businessUnit,
            moduleType:     this.selectedModule,
        }
        return firstValueFrom(this.supplierRatingModuleService.getModuleSetupData(params)).then(data => {
            if (data) {
                this.supplierRating = data.srPwadmin ?? {};
                this.prepareCheckboxData();
            }
        });
    }

    performUpdate() {
        let params: SaveSupplierRatingModuleDTO = {
            srPwadmin: this.supplierRating,
        }

        this.supplierRatingModuleService.saveOrUpdateSupplierRatingModule(params).subscribe(data => {
            if (data && data.srPwadmin) {
                hideModal(this.supplierRatingModule.nativeElement);
            }
        });
    }

    checkBoxToggled(dataFieldName: string): void {
        this.supplierRating[dataFieldName] = this.checkboxFields[dataFieldName] ? 'T' : 'F';
    }

    openSupplierRatingModule(securityGroup: string, selectedModule: string): void {
        this.securityGroup = securityGroup;
        this.selectedModule = selectedModule;
        this.initializeData().then(() => {
            showModal(this.supplierRatingModule.nativeElement);
        });
    }

}

type CheckboxFieldsType = {
    modSpecificMotd?: boolean;
}// Missing CommonModule export
