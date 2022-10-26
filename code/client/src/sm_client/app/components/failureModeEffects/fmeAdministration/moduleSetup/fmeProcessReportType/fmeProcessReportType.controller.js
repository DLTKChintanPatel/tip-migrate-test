// LINT_TAG C38B1166B106AF361EA755FE737DD496108AFEDA2711B9DE35FE7549611227B3
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class FmeProcessReportTypeController extends ComponentController {
    constructor(name, fmeProcessReportTypeService, dataService, $state, fmeProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.fmeProcessReportTypeService = fmeProcessReportTypeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = fmeProcessReportTypeDomain;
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

        if (!this.$state.previousState.name.includes("app.fmeprocessreporttype")) {
            this.domain.clear();
        }
    }

    setIsReadOnlyValue() {
        //TODO: add menu access parameters
        let menuAccess = this.getMenuAccess('FMEfrmFmeProcessReportType');
        if (menuAccess.accessType != 'N') {
            this.domain.isScreenReadOnly = menuAccess.accessType != 'E';
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.isScreenReadOnly = true;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.$state.go('error', { "data": this.warningMessage });
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = angular.copy(record);
        this.domain.currentSelectedRecordOriginalData = record;
        this.scope.$broadcast('FME_PROCESS_REPORT_TYPE_RECORD_CHANGED');
    }

    allowPrev() {
        return (this.domain.saveDataDisable && this.domain.fmeProcessReportTypeGridResults
            && this.domain.fmeProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0);
    }

    allowNext() {
        return (this.domain.saveDataDisable && this.domain.fmeProcessReportTypeGridResults
            && this.domain.fmeProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex < (this.domain.fmeProcessReportTypeGridResults.length - 1));
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.fmeProcessReportTypeGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.fmeProcessReportTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.fmeProcessReportTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.fmeProcessReportTypeGridResults.length - 1;
        this.setRecord(this.domain.fmeProcessReportTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewFmeProcessReportType() {
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewFmeProcessReportType();
        this.$state.go('app.fmeprocessreporttype.fmeprocessreporttypegeneral');
    }

    getNewFmeProcessReportType() {
        return {
            "fmeRptType":             null,
            "fmeRptTypeOrder":        null,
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
            "fmeRptType":   this.domain.currentSelectedRecord.fmeRptType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.fmeProcessReportTypeService.deleteFmeProcessReportRecord(params).then(data => {
            if (data.message) {
                this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.fmeProcessReportTypeGridData.length > 0) {
            let index = this.domain.fmeProcessReportTypeGridData.findIndex(item => item.fmeRptType === this.domain.currentSelectedRecord.fmeRptType);
            if (index != -1) {
                this.domain.fmeProcessReportTypeGridData.splice(index, 1);
            }

            index = this.domain.fmeProcessReportTypeGridResults.findIndex(item => item.fmeRptType === this.domain.currentSelectedRecord.fmeRptType);
            if (index != -1) {
                this.domain.fmeProcessReportTypeGridResults.splice(index, 1);
                if (this.domain.fmeProcessReportTypeGridResults.length > 0) {
                    if (this.domain.fmeProcessReportTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.fmeProcessReportTypeGridResults[this.domain.currentRecordIndex]);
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
                "fmeProcessReportRecord": this.domain.currentSelectedRecord,
                "businessUnit":           this.domain.currentSelectedRecord.businessUnit,
                "isNew":                  this.domain.newRecord
            };
            if (!params.fmeProcessReportRecord.fmeRptType) {
                this.showMessageBox("PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (params.fmeProcessReportRecord.fmeRptTypeOrder == null) {
                this.showMessageBox("PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.fmeProcessReportTypeService.updateSaveFmeProcessReportRecord(params).then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.currentSelectedRecordOriginalData = data.fmeProcessReportRecord;
                        this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                        this.updateFmeProcessReportTypeGridData();
                        this.clearFlags();
                        this.scope.$broadcast("FME_PROCESS_REPORT_TYPE_RECORD_CHANGED");
                    }
                });
            }
        }
    }

    updateFmeProcessReportTypeGridData() {
        if (!this.domain.newRecord) {
            if (this.domain.fmeProcessReportTypeGridData && this.domain.fmeProcessReportTypeGridData.length > 0) {
                let rowIndex = this.domain.fmeProcessReportTypeGridData.findIndex(item => item.fmeRptType == this.domain.currentSelectedRecordOriginalData.fmeRptType);
                if (rowIndex != -1) {
                    this.domain.fmeProcessReportTypeGridData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if (this.domain.fmeProcessReportTypeGridResults && this.domain.fmeProcessReportTypeGridResults.length > 0) {
                let rowIndex = this.domain.fmeProcessReportTypeGridResults.findIndex(item => item.fmeRptType == this.domain.currentSelectedRecordOriginalData.fmeRptType);
                if (rowIndex != -1) {
                    this.domain.fmeProcessReportTypeGridResults[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.domain.fmeProcessReportTypeGridData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.fmeProcessReportTypeGridResults.push(this.domain.currentSelectedRecordOriginalData);
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.clearFlags();
        this.scope.$broadcast('FME_PROCESS_REPORT_TYPE_RECORD_CHANGED');
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let fmeProcessReportTabList = [
            'fmeProcessReportIntroduction',
            'fmeProcessReportGeneral',
            'fmeProcessReportBodyAndClosing'
        ];
        if (fmeProcessReportTabList.indexOf(this.name) != -1) {
            let allowedState = [
                'app.fmeprocessreporttype.fmeprocessreporttypeintroduction',
                'app.fmeprocessreporttype.fmeprocessreporttypegeneral',
                'app.fmeprocessreporttype.fmeprocessreporttypebodyandclosing'
            ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    loadFmeProcessReportTypeMemoText(memoType, mtsn) {
        let fmeProcessReportTypeIntroRequestDto = {
            "moduleType":   "FME",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        if (fmeProcessReportTypeIntroRequestDto.mtsn != null && fmeProcessReportTypeIntroRequestDto.mtsn != 0) {
            this.fmeProcessReportTypeService.getMemoText( fmeProcessReportTypeIntroRequestDto ).then( data => {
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

export default FmeProcessReportTypeController;
