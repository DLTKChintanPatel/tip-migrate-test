'use strict';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersCommonController} from "./globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "./globalProductParameters.domain";
import {GlobalProductParametersService} from "./globalProductParameters.service";
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import * as lodash from 'lodash';
import {GSetupDTO} from "src/sm_client/app/common/dataservice/dto/gSetupDTO.model";
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
    selector: 'global-product-parameters',
    templateUrl: './globalProductParameters.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceTabsComponent,
        FormsModule,
        CommonModule,
        DownloadModuleTypeSettingsComponent
    ]
})
export class GlobalProductParametersComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    globalProductParametersService: GlobalProductParametersService;
    domain: GlobalProductParametersDomain;
    tipSharedService: TipSharedService;
    
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(globalProductParametersService: GlobalProductParametersService,
                globalProductParametersDomain: GlobalProductParametersDomain, tipSharedService: TipSharedService, router: Router) {
        super("globalProductParameters", globalProductParametersDomain, tipSharedService, router);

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
            // Capture the original indexing option before save
            const originalIndexingOption = this.domain.currentSelectedRecordOriginal?.indexingOption;
            const currentIndexingOption = this.domain.currentSelectedRecord?.indexingOption;
            const originalIndexingOptionFromDB = this.domain.originalIndexingOptionFromDB;

            // Check if indexing option has changed OR if this is the first time an indexing option is being set
            // (originalIndexingOptionFromDB was null/undefined and now we have a value)
            const indexingOptionChanged = originalIndexingOption !== currentIndexingOption;
            const isFirstTimeIndexingOptionSet = !originalIndexingOptionFromDB &&
                                                 currentIndexingOption &&
                                                 (currentIndexingOption === 'all' || currentIndexingOption === 'fromDate' || currentIndexingOption === 'newOnly');

            let params : GSetupDTO = {
                ...this.domain.currentSelectedRecord,
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            // Convert documentTypes array to JSON string if it's an array
            if (Array.isArray(params.documentTypes)) {
                params.documentTypes = JSON.stringify(params.documentTypes);
            }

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

                        // Start the DMS Vector Sync batch job if:
                        // 1. Indexing option changed (user switched from one option to another), OR
                        // 2. This is the first time an indexing option is being set (was null/undefined in DB, now has a value)
                        // This is a fire-and-forget background process that doesn't block the UI
                        if ((indexingOptionChanged || isFirstTimeIndexingOptionSet) &&
                            currentIndexingOption &&
                            (currentIndexingOption === 'all' || currentIndexingOption === 'fromDate' || currentIndexingOption === 'newOnly')) {
                            // Fire the batch job start in the background without blocking the UI
                            this.globalProductParametersService.startDelaBatchJob().subscribe({
                                next: (batchResult: any) => {
                                    // Log success but don't show blocking dialogs
                                    console.log('DMS Vector Sync batch job started:', batchResult);
                                },
                                error: (error) => {
                                    // Log the error without blocking the user
                                    console.error('Error starting batch job:', error);

                                    // Handle specific error cases with user-friendly messages
                                    if (error?.error?.errorCode === 'SYNC_BLOCKED') {
                                        // Another sync is running - show a non-blocking notification
                                        this.tipSharedService.messageDialogBoxService.show(
                                            error.error.message || 'Another sync is currently running. The batch job will need to be started manually after the current job completes.',
                                            this.enums.MESSAGE_DIALOG_BOX.OK
                                        );
                                    }
                                    // For other errors, just log to console (don't block the user)
                                }
                            });

                            // Update the tracked original value from DB after triggering the batch job
                            this.domain.originalIndexingOptionFromDB = currentIndexingOption;
                        }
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
        this.navToTab('/app/accesscontrol/globalproductparameters/globalproductparametersactivation');
    }

    navToHistory() : void {
        this.navToTab('/app/accesscontrol/globalproductparameters/globalproductparametershistory');
    }

    openDownloadModuleTypeSettingsModal(): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal("AC_GLOBAL", this.domain.currentSelectedRecord.businessUnit);
    }
}
