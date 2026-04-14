'use strict';
import {ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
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
                globalProductParametersDomain: GlobalProductParametersDomain, tipSharedService: TipSharedService, router: Router,
                private cdr: ChangeDetectorRef) {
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
        // Clear DELA validation state first so popup and red borders disappear immediately
        if (this.domain.resetDelaValidation) {
            this.domain.resetDelaValidation();
        }
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginal);
            this.domain.saveCancel();
            this.domain.dispatchEvent('RESET_COMMENT_ATTACHMENT');
            this.cdr.detectChanges();
            // Trigger the AI Agent child's own CD — it lives in a router-outlet subtree
            // that is not reached by the parent's detectChanges()
            if (this.domain.onCancelRecord) {
                this.domain.onCancelRecord();
            }
        });
    }

    saveData() : void {
        // PREVENT-UM-0001: Warn if either PIN auth checkbox is checked but Minimum Pin Length is not set
        if ((this.domain.currentSelectedRecord.usePwTimeout === 'T' || this.domain.currentSelectedRecord.enablePinAuthOts === 'T') &&
            !this.domain.currentSelectedRecord.pinMinLength) {
            this.showWarningMessage(this.lang().PLEASE_ENTER_MINIMUM_PIN_LENGTH).then(() => {
                this.navigate(['/app/accesscontrol/globalproductparameters/globalproductparameterspasswordauthentication/userauthentication'])
                    .then(() => {
                        setTimeout(() => {
                            $('#gppPinMinLength').focus();
                        }, 0);
                    });
            });
            return;
        }

        // If the Dela Setup tab is active it registers a validation callback.
        // Call it before saving; if it returns false the popup is already shown in the child.
        if (this.domain.validateDelaSetup && !this.domain.validateDelaSetup()) {
            return;
        }

        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            const currentIndexingOption = this.domain.currentSelectedRecord?.indexingOption;

            // FIRE-AND-FORGET: Start the batch job in parallel with save (don't wait for save to complete)
            // This runs immediately in the background without blocking the UI or waiting for save
            // Trigger batch job whenever saving with any indexing option selected
            /*if (currentIndexingOption &&
                (currentIndexingOption === 'all' || currentIndexingOption === 'fromDate' || currentIndexingOption === 'newOnly')) {

                // Fire the batch job start immediately - runs in parallel with save
                this.globalProductParametersService.startDelaBatchJob().subscribe({
                    next: (batchResult: any) => {
                        console.log('DMS Vector Sync batch job started:', batchResult);
                    },
                    error: (error) => {
                        console.error('Error starting batch job:', error);
                        if (error?.error?.errorCode === 'SYNC_BLOCKED') {
                            this.tipSharedService.messageDialogBoxService.show(
                                error.error.message || 'Another sync is currently running. The batch job will need to be started manually after the current job completes.',
                                this.enums.MESSAGE_DIALOG_BOX.OK
                            );
                        }
                    }
                });
            } */

            let params : GSetupDTO = {
                ...this.domain.currentSelectedRecord,
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            // Convert documentTypes array to JSON string if it's an array
            if (Array.isArray(params.documentTypes)) {
                params.documentTypes = JSON.stringify(params.documentTypes);
            }

            // Save runs in parallel with batch job (fire-and-forget)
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
        this.navToTab('/app/accesscontrol/globalproductparameters/globalproductparametersactivation');
    }

    navToHistory() : void {
        this.navToTab('/app/accesscontrol/globalproductparameters/globalproductparametershistory');
    }

    openDownloadModuleTypeSettingsModal(): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal("AC_GLOBAL", this.domain.currentSelectedRecord.businessUnit);
    }
}
