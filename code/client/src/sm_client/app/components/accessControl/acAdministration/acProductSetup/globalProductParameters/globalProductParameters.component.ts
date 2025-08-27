'use strict';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersCommonController} from "./globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "./globalProductParameters.domain";
import {GlobalProductParametersService} from "./globalProductParameters.service";
import {
    TipAttachmentBarComponent
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import {GSetupDTO} from "src/sm_client/app/common/dataservice/dto/gSetupDTO.model";
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ExportImportLogComponent } from '../importExportBuSettings/exportImportLog/exportImportLog.component';
@Component({
    selector: 'global-product-parameters',
    templateUrl: './globalProductParameters.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceTabsComponent,
        FormsModule,
        CommonModule,
        TipAttachmentBarComponent,
        DownloadModuleTypeSettingsComponent,
        ExportImportLogComponent
    ],
    
})
export class GlobalProductParametersComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    globalProductParametersService: GlobalProductParametersService;
    domain: GlobalProductParametersDomain;
    tipSharedService: TipSharedService;
    
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(globalProductParametersService: GlobalProductParametersService,
                globalProductParametersDomain: GlobalProductParametersDomain, tipSharedService: TipSharedService) {
        super("globalProductParameters", globalProductParametersDomain, tipSharedService);

        this.domain = globalProductParametersDomain;
        this.globalProductParametersService = globalProductParametersService;
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.allAttachmentBarComponents = [];
        this.hasSavedAttachmentBars = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cancelData() : void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginal);
            this.domain.saveCancel();
            this.domain.dispatchEvent('RESET_COMMENT_ATTACHMENT');
        });
    }

    saveData() : void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            let params : GSetupDTO = {
                ...this.domain.currentSelectedRecord,
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.globalProductParametersService.updateGSetup( params )
                .subscribe( result => {
                    if ( result.message ) {
                        this.showWarningMessage(result.message);
                    } else {
                        let li = this.userData.licenseInfo;
                        if ( !li.licenseType || li.licenseType.toUpperCase() != "PRODUCTION") {
                            this.setMegaColor(this.domain.currentSelectedRecord.nonProdMegaColor);
                        }
                        this.domain.setCurrentSelected(result);
                        this.domain.dispatchEvent('RECORD_SAVED');
                        if (this.domain.historyVisible) {
                            this.domain.originalGridData.unshift(result);
                            this.domain.currentRecordIndex = 0;
                        }
                        this.domain.saveCancel();
                    }
                } );
        });
    }

    showHistory() : void {
        this.domain.historyVisible = true;
        this.navToHistory();
    }

    showCurrent() : void {
        this.domain.historyVisible = false;
        this.firstRecord();
        this.navToActivation();
    }

    prevRecord() : void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() : void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() : void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() : void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () : boolean {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0);
    }

    allowNext () : boolean {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1));
    }

    navToActivation() : void {
        this.navToTab('app.accesscontrol.globalproductparameters.globalproductparametersactivation');
    }

    navToHistory() : void {
        this.navToTab('app.accesscontrol.globalproductparameters.globalproductparametershistory');
    }

    openDownloadModuleTypeSettingsModal(): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal("AC_GLOBAL", this.domain.currentSelectedRecord.businessUnit);
    }
}
