// LINT_TAG 97904524127C0A29E4594D259E07A267EDFE1EDA0E5E2577313967ACD4AD7481
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class ApqProcessReportTypeController extends ComponentController {
    constructor(name, apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.apqProcessReportTypeService = apqProcessReportTypeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = apqProcessReportTypeDomain;
        this.scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        this.scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        if (!this.$state.previousState.name.includes("app.apqprocessreporttype")) {
            this.domain.clear();
        }
    }

    setIsReadOnlyValue() {
        //TODO: add menu access parameters
        if (this.userData.menuAccessMap.APQfrmApqPrcessReport1080 && this.userData.menuAccessMap.APQfrmApqPrcessReport1080.accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }

        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = angular.copy(record);
        this.domain.currentSelectedRecordOriginalData = record;
        this.scope.$broadcast('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED');
    }

    allowPrev() {
        return (this.domain.saveDataDisable && this.domain.apqProcessReportTypeGridResults
            && this.domain.apqProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0);
    }

    allowNext() {
        return (this.domain.saveDataDisable && this.domain.apqProcessReportTypeGridResults
            && this.domain.apqProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex < (this.domain.apqProcessReportTypeGridResults.length - 1));
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.apqProcessReportTypeGridResults.length - 1;
        this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewApqProcessReportType() {
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewApqProcessReportType();
        this.$state.go('app.apqprocessreporttype.apqprocessreporttypegeneral');
    }

    getNewApqProcessReportType() {
        return {
            "apqRptType":             null,
            "apqRptTypeOrder":        null,
            "showProcessingValue":    false,
            "showApprovalsValue":     false,
            "showClosureValue":       false,
            "showActionHistValue":    false,
            "dfltLinesHeader":        null,
            "dfltLinesBody":          null,
            "dfltLinesFooter":        null,
            "attention":              null,
            "showAttentionValue":     false,
            "reportTitle":            null,
            "showReportTitleValue":   false,
            "introMtsn":              0,
            "showIntroMtsnValue":     false,
            "closeMtsn":              0,
            "showCloseMtsnValue":     false,
            "author":                 null,
            "showAuthorValue":        false,
            "authTitle":              null,
            "showAuthTitleValue":     false,
            "businessUnit":           this.userData.businessUnit,
            "showBlankApprovalValue": false,
            "showBlankClosureValue":  false,
            "pageHeaderMtsn":         0,
            "pageFooterMtsn":         0,
            "addPageHeaderValue":     false,
            "addPageFooterValue":     false,
            "introText":              null,
            "introTextUpdated":       false,
            "closeText":              null,
            "closeTextUpdated":       false,
            "pageHeaderText":         null,
            "pageHeaderTextUpdated":  false,
            "pageFooterText":         null,
            "pageFooterTextUpdated":  false
        };
    }

    openDeleteConfirmModal() {
        this.showMessageBox("DELETE_TYPE_WITH_RELATIONS_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "apqRptType":   this.domain.currentSelectedRecord.apqRptType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.apqProcessReportTypeService.deleteApqProcessReportRecord(params).then(data => {
            if (data.message) {
                this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.apqProcessReportTypeGridData.length > 0) {
            let index = this.domain.apqProcessReportTypeGridData.findIndex(item => item.apqRptType === this.domain.currentSelectedRecord.apqRptType);
            if (index != -1) {
                this.domain.apqProcessReportTypeGridData.splice(index, 1);
            }

            index = this.domain.apqProcessReportTypeGridResults.findIndex(item => item.apqRptType === this.domain.currentSelectedRecord.apqRptType);
            if (index != -1) {
                this.domain.apqProcessReportTypeGridResults.splice(index, 1);
                if (this.domain.apqProcessReportTypeGridResults.length > 0) {
                    if (this.domain.apqProcessReportTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        let message = this.validateRecord();
        if (message) {
            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.convertDataForServer(this.domain.currentSelectedRecord);
            let params = {
                "apqProcessReportRecord": this.domain.currentSelectedRecord,
                "businessUnit":           this.domain.currentSelectedRecord.businessUnit,
                "isNew":                  this.domain.newRecord
            };
            if (!params.apqProcessReportRecord.apqRptType) {
                this.showMessageBox("PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (params.apqProcessReportRecord.apqRptTypeOrder == null) {
                this.showMessageBox("PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqProcessReportTypeService.updateSaveApqProcessReportRecord(params).then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.currentSelectedRecordOriginalData = data.apqProcessReportRecord;
                        this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                        this.updateApqProcessReportTypeGridData();
                        this.clearFlags();
                        this.scope.$broadcast("APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED");
                    }
                });
            }
        }
    }

    updateApqProcessReportTypeGridData() {
        if (!this.domain.newRecord) {
            if (this.domain.apqProcessReportTypeGridData && this.domain.apqProcessReportTypeGridData.length > 0) {
                let rowIndex = this.domain.apqProcessReportTypeGridData.findIndex(item => item.apqRptType == this.domain.currentSelectedRecordOriginalData.apqRptType);
                if (rowIndex != -1) {
                    this.domain.apqProcessReportTypeGridData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if (this.domain.apqProcessReportTypeGridResults && this.domain.apqProcessReportTypeGridResults.length > 0) {
                let rowIndex = this.domain.apqProcessReportTypeGridResults.findIndex(item => item.apqRptType == this.domain.currentSelectedRecordOriginalData.apqRptType);
                if (rowIndex != -1) {
                    this.domain.apqProcessReportTypeGridResults[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.domain.apqProcessReportTypeGridData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.apqProcessReportTypeGridResults.push(this.domain.currentSelectedRecordOriginalData);
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.clearFlags();
        this.scope.$broadcast('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED');
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let apqProcessReportTabList = [
            'apqProcessReportIntroduction',
            'apqProcessReportGeneral',
            'apqProcessReportBodyAndClosing'
        ];
        if (apqProcessReportTabList.indexOf(this.name) != -1) {
            let allowedState = [
                'app.apqprocessreporttype.apqprocessreporttypeintroduction',
                'app.apqprocessreporttype.apqprocessreporttypegeneral',
                'app.apqprocessreporttype.apqprocessreporttypebodyandclosing'
            ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    loadApqProcessReportTypeMemoText(memoType, mtsn) {
        let apqProcessReportTypeIntroRequestDto = {
            "moduleType":   "APQ",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        if (apqProcessReportTypeIntroRequestDto.mtsn != null && apqProcessReportTypeIntroRequestDto.mtsn != 0) {
            this.apqProcessReportTypeService.getMemoText( apqProcessReportTypeIntroRequestDto ).then( data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateMemo(memoType, data.memoHtml);
                }
            });
        } else {
            this.updateMemo(memoType, '');
        }
    }

    updateMemo(memoType, memoText) {
        switch (memoType) {
            case "introText":
                this.domain.currentSelectedRecord.introTextUpdated = false;
                this.domain.currentSelectedRecord.introText = memoText;
                break;
            case "headerText":
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.pageHeaderText = memoText;
                break;
            case "closeText":
                this.domain.currentSelectedRecord.closeTextUpdated = false;
                this.domain.currentSelectedRecord.closeText = memoText;
                break;
            case "footerText":
                this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                this.domain.currentSelectedRecord.pageFooterText = memoText;
                break;
            default:
                break;
        }
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    convertDataForUi(item) {
        item.showProcessingValue = item.showProcessing == 'T' ? true : false;
        item.showApprovalsValue = item.showApprovals == 'T' ? true : false;
        item.showFollowupValue = item.showFollowup == 'T' ? true : false;
        item.showClosureValue = item.showClosure == 'T' ? true : false;
        item.showActionHistValue = item.showActionHist == 'T' ? true : false;
        item.showAttentionValue = item.showAttention == 'T' ? true : false;
        item.showReportTitleValue = item.showReportTitle == 'T' ? true : false;
        item.showIntroMtsnValue = item.showIntroMtsn == 'T' ? true : false;
        item.showCloseMtsnValue = item.showCloseMtsn == 'T' ? true : false;
        item.showAuthorValue = item.showAuthor == 'T' ? true : false;
        item.showAuthTitleValue = item.showAuthTitle == 'T' ? true : false;
        item.showBlankApprovalValue = item.showBlankApproval == 'T' ? true : false;
        item.showBlankClosureValue = item.showBlankClosure == 'T' ? true : false;
        item.addPageHeaderValue = item.addPageHeader == 'T' ? true : false;
        item.addPageFooterValue = item.addPageFooter == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.showProcessing = item.showProcessingValue == true ? 'T' : 'F';
        item.showApprovals = item.showApprovalsValue == true ? 'T' : 'F';
        item.showClosure = item.showClosureValue == true ? 'T' : 'F';
        item.showActionHist = item.showActionHistValue == true ? 'T' : 'F';
        item.showAttention = item.showAttentionValue == true ? 'T' : 'F';
        item.showReportTitle = item.showReportTitleValue == true ? 'T' : 'F';
        item.showIntroMtsn = item.showIntroMtsnValue == true ? 'T' : 'F';
        item.showCloseMtsn = item.showCloseMtsnValue == true ? 'T' : 'F';
        item.showAuthor = item.showAuthorValue == true ? 'T' : 'F';
        item.showAuthTitle = item.showAuthTitleValue == true ? 'T' : 'F';
        item.showBlankApproval = item.showBlankApprovalValue == true ? 'T' : 'F';
        item.showBlankClosure = item.showBlankClosureValue == true ? 'T' : 'F';
        item.addPageHeader = item.addPageHeaderValue == true ? 'T' : 'F';
        item.addPageFooter = item.addPageFooterValue == true ? 'T' : 'F';
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
            {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    this.showMessageBox("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            }
        }
        return doLogout;
    }

    validateRecord() {
        if (this.domain.currentSelectedRecord.dfltLinesHeader > 7
            || this.domain.currentSelectedRecord.dfltLinesBody > 7
            || this.domain.currentSelectedRecord.dfltLinesFooter > 7) {
            return "BLANK_LINE_LIMIT_EXCEEDED";
        }
        return null;
    }
}

export default ApqProcessReportTypeController;
