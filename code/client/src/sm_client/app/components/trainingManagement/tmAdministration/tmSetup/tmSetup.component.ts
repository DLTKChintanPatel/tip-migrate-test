import { UIRouter } from "@uirouter/core";
import angular from "angular";
import lodash from "lodash";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { cancelAttachmentBars, saveAttachmentBars } from "../../../attachmentBar/attachmentBar";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { TmSetupDomain } from "./tmSetup.domain";
import { TmSetupService } from "./tmSetup.service";
import { TmSetupCommonController } from "./tmSetupCommon.controller";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import $log from 'hlog';

@Component({
    selector: 'tm-setup',
    templateUrl: './tmsetup.html',
})

export class TmSetupComponent extends TmSetupCommonController implements OnInit, OnDestroy{
    tmSetupService: TmSetupService;
    domain: TmSetupDomain;
    warningYesNoMessage: any;
    softWarningMessageClickYes: () => void;
    softWarningMessageClickNo: any;

    constructor(tmSetupService: TmSetupService, dataService: DataService, tmSetupDomain: TmSetupDomain,
            messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {

        super('tmSetup', dataService, uiRouter, tmSetupDomain, tipSharedService);

        this.domain = tmSetupDomain;
        this.dataService = dataService;
        this.tmSetupService = tmSetupService;
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.allAttachmentBarSettings = [];
        this.subscribeToEventQueueService(this.domain, "UPDATE_LANG", (event) => {
            this.vari = this.dataService.returnLanguage();
        });
    
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            showModal("#tmParamsParentWarningModal")
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.resetFlags();
        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        this.parentRecordChanged();
        this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.recordNotEditing = false;
        this.domain.dispatchEvent("RECORD_EDITABLE");
    }

    cancelEdit() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.resetFlags();
            if (this.domain.originalGridData.length > 0) {
                this.domain.currentSelectedRecord = angular.copy(this.domain.originalSelectedRecord);
                this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
            } else {
                this.domain.currentSelectedRecord = {};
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
                this.warningYesNoMessage = this.vari[0].DO_YOU_WISH_TO_REVERT;
                showModal("tmParamsYesNoParentWarningModal");
                this.softWarningMessageClickYes = this.dataChanged;
                this.softWarningMessageClickNo = null;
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
                        this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                        showModal('#warningMess');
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
            this.warningYesNoMessage = this.vari[0].DO_YOU_WISH_TO_UPDATE_TM_SETUP;
            showModal("#tmParamsYesNoParentWarningModal");
            this.softWarningMessageClickYes = this.saveDataToDb;
            this.softWarningMessageClickNo = null;
        } else {
            this.warningMessage = this.vari[0].PLEASER_SELECT_A_RECORD_BEFORE_SAVING;
            showModal("#tmParamsParentWarningModal");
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
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.currentSelectedRecord) {
                this.domain.currentSelectedRecord.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.currentSelectedRecord.commentsText);
                let params = {
                    "tmSetupRecord": this.domain.currentSelectedRecord,
                    "businessUnit":  this.domain.currentSelectedRecord.businessUnit
                };
                this.tmSetupService.updateTmSetup(params).subscribe(data =>{
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal("#tmParamsParentWarningModal")
                    } else {
                        if (data.tmSetupRecord) {
                            this.resetFlags();
                            if (this.domain.originalGridData.length > 0) {
                                this.domain.currentSelectedRecord = angular.copy(this.domain.originalSelectedRecord);
                                this.domain.currentSelectedRecord.isActive = "F";
                                this.domain.originalGridData[0] = angular.copy(this.domain.currentSelectedRecord);
                                data.tmSetupRecord.isActive = "T";
                                this.domain.currentRecordIndex = 0;
                                this.domain.currentSelectedRecord = {};
                                this.domain.currentSelectedRecord = data.tmSetupRecord;
                                this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
                                this.domain.originalSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
                                this.domain.originalGridData.splice(0, 0, this.domain.currentSelectedRecord);
                            } else {
                                this.domain.currentRecordIndex = 0;
                                this.domain.currentSelectedRecord = {};
                                this.domain.currentSelectedRecord = data.tmSetupRecord;
                                this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
                                this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                                this.domain.originalSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
                            }
                            this.$state.go( this.$state.current.name, {},  { "reload": this.$state.current.name } );
                            
                        }
                    }
                });
            }
        });
    }

    validateNumberLen(field) {
        if (field == 'Escalation' && lodash.get(this, "domain.currentSelectedRecord.escOverdue", null)) {
            if (this.domain.currentSelectedRecord.escOverdue > 99999) {
                this.domain.currentSelectedRecord.escOverdue = 99999;
            } else if (this.domain.currentSelectedRecord.escOverdue < -99999) {
                this.domain.currentSelectedRecord.escOverdue = -99999;
            }
        }
        this.dataChanged();
    }
}
