import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmSetupDomain } from "./tmSetup.domain";
import { TmSetupService } from "./tmSetup.service";
import { TmSetupCommonController } from "./tmSetupCommon.controller";
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import $log from 'hlog';
import { TipAttachmentBarComponent } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DownloadModuleTypeSettingsComponent } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'tm-setup',
    templateUrl: './tmsetup.html',
})

export class TmSetupComponent extends TmSetupCommonController implements OnInit, OnDestroy{
    tmSetupService: TmSetupService;
    domain: TmSetupDomain;
    warningYesNoMessage: any;
    softWarningMessageClickYes: Function;
    softWarningMessageClickNo: Function;
    
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(tmSetupService: TmSetupService, tmSetupDomain: TmSetupDomain, tipSharedService: TipSharedService) {

        super('tmSetup', tmSetupDomain, tipSharedService);

        this.domain = tmSetupDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.tmSetupService = tmSetupService;
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.currentSelectedRecord = {};
        this.domain.allAttachmentBarComponent = [];
        this.subscribeToEventQueueService(this.domain, "UPDATE_LANG", (event) => {
            this.vari = this.angularDataService.returnLanguage();
        });
        
        // Register for transitions within the TM Parameters module
        this.tipSharedService.uiRouter.transitionService.onSuccess({ 
            to: (state) => state.name.startsWith('app.trainingmanagement.tmsetup')
        }, (transition) => {
            // If record was recently canceled, restore values on tab navigation
            if (this.domain.recordRecentlyCanceled && this.domain.savedOriginalRecord) {
                // Reset the current selected record to match the original
                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.savedOriginalRecord);
                
                // Ensure revision date string is properly formatted
                if (this.domain.currentSelectedRecord.revisionDate) {
                    this.domain.currentSelectedRecord.revisionDateString = 
                        dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
                }
                
                // Dispatch the event to notify all components to update their state
                this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
            }
        });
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
        this.domain.currentSelectedRecord = record;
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
            // First, reset all flags
            this.resetFlags();
            
            // Set the flag for tab navigation handling
            this.domain.recordRecentlyCanceled = true;
            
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
            
            // Find the correct index in the grid if needed
            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                this.domain.currentRecordIndex = this.domain.originalGridData
                            .findIndex(row => row.tmSetupPk == this.domain.currentSelectedRecord.tmSetupPk);
            }
            
            // Format the revision date string for display
            if (this.domain.currentSelectedRecord.revisionDate) {
                this.domain.currentSelectedRecord.revisionDateString = 
                    dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
            }
            
            // Notify all components that the record has been changed/restored
            this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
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
            if (this.uiRouter.globals.current.name == 'app.trainingmanagement.tmsetup.tmsetuplist') {
                this.navToValidationTab();
            }
        } else {
            //requery double check no previous records -- Only if they made bu before tm setup was added to bu create
            let params = {
                "businessUnit": this.userData.businessUnit
            };

            this.tmSetupService.getTmParametersList( params )
                .subscribe( data => {
                    $log.info( 'getTmParametersList: ', data );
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
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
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
                                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
                                this.domain.currentSelectedRecord.isActive = "F";
                                this.domain.originalGridData[0] = lodash.cloneDeep(this.domain.currentSelectedRecord);
                                data.tmSetupRecord.isActive = "T";
                                this.domain.currentRecordIndex = 0;
                                this.domain.currentSelectedRecord = null;
                                this.domain.currentSelectedRecord = data.tmSetupRecord;
                                this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
                                this.domain.originalSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                                this.domain.originalGridData.splice(0, 0, this.domain.currentSelectedRecord);
                            } else {
                                this.domain.currentRecordIndex = 0;
                                this.domain.currentSelectedRecord = null;
                                this.domain.currentSelectedRecord = data.tmSetupRecord;
                                this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
                                this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                                this.domain.originalSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                            }

                            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
                            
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
        this.domain.allAttachmentBarComponent.forEach(att => {
            att.settings.prevAttachGrp = att.settings.attachmentGrp;
            att.settings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
            att.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, null ,null, "Parameters Comments", null);
        });
        TipAttachmentBarComponent.updateDmWhereUsedList(this.domain.allAttachmentBarComponent);
    }
}
