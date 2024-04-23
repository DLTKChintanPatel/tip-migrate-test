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
        this.resetFlags();
        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        this.domain.dispatchEvent('RECORD_CHANGED');
        this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.resetFlags();
            if (this.domain.originalGridData.length > 0) {
                this.domain.currentRecordIndex = this.domain.originalGridData
                            .findIndex( row => row.tmSetupPk == this.domain.originalSelectedRecord.tmSetupPk);
                this.domain.currentSelectedRecord =  this.domain.originalGridData[this.domain.currentRecordIndex];
                this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
            } else {
                this.domain.currentSelectedRecord = null;
            }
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
        if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1 && this.domain.currentRecordIndex < this.domain.mappedGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.mappedGridData.length - 1;
            this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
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
