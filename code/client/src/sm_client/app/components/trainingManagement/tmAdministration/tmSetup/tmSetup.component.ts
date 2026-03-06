import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmSetupDomain } from "./tmSetup.domain";
import { TmSetupService } from "./tmSetup.service";
import { TmSetupCommonController } from "./tmSetupCommon.controller";
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DownloadModuleTypeSettingsComponent } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'tm-setup',
    templateUrl: './tmsetup.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ]
})
export class TmSetupComponent extends TmSetupCommonController implements OnInit, OnDestroy{
    tmSetupService: TmSetupService;
    domain: TmSetupDomain;
    warningYesNoMessage: any;
    softWarningMessageClickYes: Function;
    softWarningMessageClickNo: Function;
    
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(tmSetupService: TmSetupService, tmSetupDomain: TmSetupDomain, tipSharedService: TipSharedService, router: Router) {

        super('tmSetup', tmSetupDomain, tipSharedService, router);

        this.domain = tmSetupDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.tmSetupService = tmSetupService;
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.currentSelectedRecord = {};
        this.domain.allAttachmentBarComponent = [];
        
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged) {
            this.warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        // CRITICAL FIX: Always use a deep clone to prevent reference sharing with grid data
        this.domain.currentSelectedRecord = lodash.cloneDeep(record);
        this.domain.originalSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        
        // Save the record in its original state before any edits are made
        // This will be our fallback for complicated cancel sequences
        this.domain.savedOriginalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        
        this.resetFlags();
        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        this.domain.dispatchEvent('RECORD_CHANGED');
        this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.resetFlags();
            
            // Check if we have a saved original record (from a multi-step edit sequence)
            if (this.domain.savedOriginalRecord) {
                // Use the saved original from before any edits started
                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.savedOriginalRecord);
            } else if (this.domain.originalSelectedRecord) {
                // Simply restore the original record data
                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
                // Save this as our reference for future cancellations
                this.domain.savedOriginalRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
            } else {
                this.domain.currentSelectedRecord = null;
                return;
            }
            
            // IMPORTANT: Do NOT update the grid data with any changes
            // The grid should maintain its original state since we're canceling
            // Just update the current record index to point to the correct record
            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                this.domain.currentRecordIndex = this.domain.originalGridData
                            .findIndex(row => row.tmSetupPk == this.domain.currentSelectedRecord.tmSetupPk);
            }
            
            // Format the revision date string for display
            if (this.domain.currentSelectedRecord.revisionDate) {
                this.domain.currentSelectedRecord.revisionDateString = 
                    dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
            }
            
            // Update record references to the cancelled state
            this.domain.originalSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            
            // Notify all components that the record has been changed/restored
            this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
            this.domain.dispatchEvent('RECORD_CHANGED');
        });
    }

    resetFlags() {
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.recordNotEditing = true;
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    prevRecord() {
        // Check if there are unsaved changes
        if (this.domain.dataChanged) {
            this.warningYesNoMessage = this.getVariMessage("UNSAVED_DATA_WARNING");
            this.softWarningMessageClickYes = () => {
                // User clicked Yes - discard changes
                // First, restore the original data
                if (this.domain.originalSelectedRecord) {
                    // Restore from the original record
                    this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
                    
                    // Reset flags
                    this.resetFlags();
                    
                    // Now proceed with navigation
                    if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1 && 
                        this.domain.currentRecordIndex > 0) {
                        this.domain.currentRecordIndex--;
                        this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
                    }
                }
            };
            
            this.softWarningMessageClickNo = () => {
                // User clicked No - keep changes
                // Do nothing
            };
            
            this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.softWarningMessageClickYes();
                    } else {
                        this.softWarningMessageClickNo();
                    }
                });
        } else {
            // No unsaved changes, proceed normally
            if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1 && 
                this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
                this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
            }
        }
    }

    nextRecord() {
        // Check if there are unsaved changes
        if (this.domain.dataChanged) {
            this.warningYesNoMessage = this.getVariMessage("UNSAVED_DATA_WARNING");
            this.softWarningMessageClickYes = () => {
                // User clicked Yes - discard changes
                // First, restore the original data
                if (this.domain.originalSelectedRecord) {
                    // Restore from the original record
                    this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
                    
                    // Reset flags
                    this.resetFlags();
                    
                    // Now proceed with navigation
                    if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1 && 
                        this.domain.currentRecordIndex < this.domain.mappedGridData.length - 1) {
                        this.domain.currentRecordIndex++;
                        this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
                    }
                }
            };
            
            this.softWarningMessageClickNo = () => {
                // User clicked No - keep changes
                // Do nothing
            };
            
            this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.softWarningMessageClickYes();
                    } else {
                        this.softWarningMessageClickNo();
                    }
                });
        } else {
            // No unsaved changes, proceed normally
            if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1 && 
                this.domain.currentRecordIndex < this.domain.mappedGridData.length - 1) {
                this.domain.currentRecordIndex++;
                this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
            }
        }
    }

    firstRecord() {
        // Check if there are unsaved changes
        if (this.domain.dataChanged) {
            this.warningYesNoMessage = this.getVariMessage("UNSAVED_DATA_WARNING");
            this.softWarningMessageClickYes = () => {
                // User clicked Yes - discard changes
                // First, restore the original data
                if (this.domain.originalSelectedRecord) {
                    // Restore from the original record
                    this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
                    
                    // Reset flags
                    this.resetFlags();
                    
                    // Now proceed with navigation
                    if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1) {
                        this.domain.currentRecordIndex = 0;
                        this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
                    }
                }
            };
            
            this.softWarningMessageClickNo = () => {
                // User clicked No - keep changes
                // Do nothing
            };
            
            this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.softWarningMessageClickYes();
                    } else {
                        this.softWarningMessageClickNo();
                    }
                });
        } else {
            // No unsaved changes, proceed normally
            if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1) {
                this.domain.currentRecordIndex = 0;
                this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
            }
        }
    }

    lastRecord() {
        // Check if there are unsaved changes
        if (this.domain.dataChanged) {
            this.warningYesNoMessage = this.getVariMessage("UNSAVED_DATA_WARNING");
            this.softWarningMessageClickYes = () => {
                // User clicked Yes - discard changes
                // First, restore the original data
                if (this.domain.originalSelectedRecord) {
                    // Restore from the original record
                    this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
                    
                    // Reset flags
                    this.resetFlags();
                    
                    // Now proceed with navigation
                    if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1) {
                        this.domain.currentRecordIndex = this.domain.mappedGridData.length - 1;
                        this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
                    }
                }
            };
            
            this.softWarningMessageClickNo = () => {
                // User clicked No - keep changes
                // Do nothing
            };
            
            this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.softWarningMessageClickYes();
                    } else {
                        this.softWarningMessageClickNo();
                    }
                });
        } else {
            // No unsaved changes, proceed normally
            if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1) {
                this.domain.currentRecordIndex = this.domain.mappedGridData.length - 1;
                this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
            }
        }
    }

    allowPrev () {
        return ( this.domain.mappedGridData && !this.domain.dataChanged && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.mappedGridData && !this.domain.dataChanged && this.domain.currentRecordIndex < ( this.domain.mappedGridData.length - 1 ) ) ? true : false;
    }

    createNewRevision() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tmsetupSn > 0) {
            if (this.domain.currentSelectedRecord.isActive == 'F') {
                this.warningYesNoMessage = this.getVariMessage("DO_YOU_WISH_TO_REVERT");
                this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).
                then(response =>{
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.dataChanged();
                    } 
                })
            } else {
                this.dataChanged();
            }
            if (this.navigationService.getCurrentState().name == '/app/trainingmanagement/tmsetup/tmsetuplist') {
                this.navToValidationTab();
            }
        } else {
            //requery double check no previous records -- Only if they made bu before tm setup was added to bu create
            let params = {
                "businessUnit": this.userData.businessUnit
            };

            this.tmSetupService.getTmParametersList( params )
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'getTmParametersList: ', data );
                    if ( data.message ) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.setupList == null || data.setupList.length == 0 ) {
                        this.domain.originalGridData = [];
                        this.createNewRecord();
                    }
                } );
        }
    }

    createNewRecord() {
        this.domain.currentSelectedRecord = {
            "tmsetupSn":              0,
            "businessUnit":           this.userData.businessUnit,
            "requireTestScore":       "N",
            "requireDateTested":      "N",
            "requireTestResult":      "N",
            "escSentTo":              "B",
            "attachmentGrp":          0,
            "deptValidate":           "O",
            "workCenterValidate":     "O",
            "jobCodeValidate":        "O",
            "locationValidate":       "O",
            "supervisorValidate":     "O",
            "personnelTypeValidate":  "O",
            "personnelClassValidate": "O",
            "trainingTypeValidate":   "O",
            "workShiftValidate":      "O",
            "trainingMethodValidate": "O",
            "roomSetupValidate":      "O",
            "surveyFreqValidate":     "O",
            "absenceNotificationTo":  "B",
            "skillClassValidate":     "O",
        };
        this.dataChanged();
        this.navToValidationTab();
    }

    saveWarningPrompt() {
        if (this.domain.currentSelectedRecord) {
            this.warningYesNoMessage = this.getVariMessage("DO_YOU_WISH_TO_UPDATE_TM_SETUP");
            this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).
            then(response =>{
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveDataToDb();
                } else {
                    // User clicked No/Cancel on the save confirmation dialog
                    // Ensure we preserve the original record data for later cancellation
                    if (!this.domain.savedOriginalRecord && this.domain.originalSelectedRecord) {
                        this.domain.savedOriginalRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
                    }
                }
            })
        } else {
            this.warningMessage = this.getVariMessage("PLEASER_SELECT_A_RECORD_BEFORE_SAVING");
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    removeHeadAndBodyTagsFromHTML ( memoText: string ) {
        let htmlText = memoText;
        // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        //, TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    saveDataToDb() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            if (this.domain.currentSelectedRecord) {
                this.domain.currentSelectedRecord.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.currentSelectedRecord.commentsText);
                let params = {
                    "tmSetupRecord": this.domain.currentSelectedRecord,
                    "businessUnit":  this.domain.currentSelectedRecord.businessUnit
                };
                this.tmSetupService.updateTmSetup(params).subscribe(data =>{
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.tmSetupRecord) {
                            this.updateDmWhereUsedList();
                            this.resetFlags();
                            
                            if (this.domain.originalGridData.length > 0) {
                                // Create a deep copy of original grid data to prevent reference issues
                                let updatedGridData = lodash.cloneDeep(this.domain.originalGridData);
                                
                                // Mark the previous revision as inactive
                                let oldRevisionIndex = updatedGridData.findIndex(
                                    row => row.tmSetupPk == this.domain.originalSelectedRecord.tmSetupPk
                                );
                                if (oldRevisionIndex >= 0) {
                                    updatedGridData[oldRevisionIndex].isActive = "F";
                                }
                                
                                // Set up the new revision record
                                data.tmSetupRecord.isActive = "T";
                                data.tmSetupRecord.revisionDateString = dateToFrmtDateDetailed(data.tmSetupRecord.revisionDate);
                                
                                // Add new revision at the beginning of the grid data
                                updatedGridData.splice(0, 0, data.tmSetupRecord);
                                
                                // Update grid data references
                                this.domain.originalGridData = updatedGridData;
                                this.domain.mappedGridData = lodash.cloneDeep(updatedGridData);
                                
                                // Set the current selected record to the new revision
                                this.domain.currentSelectedRecord = lodash.cloneDeep(data.tmSetupRecord);
                                this.domain.originalSelectedRecord = lodash.cloneDeep(data.tmSetupRecord);
                                this.domain.savedOriginalRecord = lodash.cloneDeep(data.tmSetupRecord);
                                this.domain.currentRecordIndex = 0;
                                
                            } else {
                                // First record case
                                data.tmSetupRecord.revisionDateString = dateToFrmtDateDetailed(data.tmSetupRecord.revisionDate);
                                this.domain.originalGridData.push(lodash.cloneDeep(data.tmSetupRecord));
                                this.domain.mappedGridData = lodash.cloneDeep(this.domain.originalGridData);
                                
                                this.domain.currentSelectedRecord = lodash.cloneDeep(data.tmSetupRecord);
                                this.domain.originalSelectedRecord = lodash.cloneDeep(data.tmSetupRecord);
                                this.domain.savedOriginalRecord = lodash.cloneDeep(data.tmSetupRecord);
                                this.domain.currentRecordIndex = 0;
                            }
                            
                            // Update the latest revision serial number
                            if (data.tmSetupRecord.tmsetupSn) {
                                this.domain.latestTmSetupSn = data.tmSetupRecord.tmsetupSn;
                            }
                            
                            // Notify all components that the record has been saved and changed
                            this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
                            this.domain.dispatchEvent('RECORD_CHANGED');
                            
                            // Navigate to the validation tab to show the new revision
                            this.navToValidationTab();
                        }
                    }
                });
            }
        });
    }

    openDownloadModuleTypeSettingsModal(): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal("TM", 
            this.domain.currentSelectedRecord.businessUnit);
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponent && this.domain.allAttachmentBarComponent.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponent[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null ,null, "Parameters Comments", null)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.domain.attachmentSettings],
                firstAttachment.attachmentService,
                firstAttachment.lang()
            );
        }
    }
}
