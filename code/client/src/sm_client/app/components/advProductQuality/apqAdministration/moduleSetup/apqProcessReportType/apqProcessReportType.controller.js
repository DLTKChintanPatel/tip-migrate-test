// LINT_TAG 6F3D419C73AFD7793ACD8B21BBC9A64582601FF1D444621CBE8E3AD0D6BDBF8
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class ApqProcessReportTypeController extends ComponentController {
    constructor(name, apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.apqProcessReportTypeService = apqProcessReportTypeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = apqProcessReportTypeDomain;
        this.Scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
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

        this.dataModified = () => {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
        };
    }

    setIsReadOnlyValue() {
        //TODO: add menu access parameters
        if (this.userData.menuAccessMap.CAfrmCaProcessReport416 && this.userData.menuAccessMap.CAfrmCaProcessReport416.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setIsReadOnlyValue();
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED');
    }

    prevRecord() {
        if (this.domain.apqProcessReportTypeGridResults && this.domain.apqProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.apqProcessReportTypeGridResults && this.domain.apqProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.apqProcessReportTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.apqProcessReportTypeGridResults && this.domain.apqProcessReportTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.apqProcessReportTypeGridResults && this.domain.apqProcessReportTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.apqProcessReportTypeGridResults.length - 1;
            this.setRecord(this.domain.apqProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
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
            "apqRptType":                 null,
            "apqRptTypeOrder":            null,
            "showProcessingValue":            false,
            "showApprovalsValue":        false,
            "showClosureValue":          false,
            "showActionHistValue":       false,
            "dfltLinesHeader":           null,
            "dfltLinesBody":             null,
            "dfltLinesFooter":           null,
            //"reportStyle":               "N", Check if needed
            "attention":                 null,
            "showAttentionValue":        false,
            "reportTitle":               null,
            "showReportTitleValue":      false,
            "introMtsn":                 0,
            "showIntroMtsnValue":        false,
            "closeMtsn":                 0,
            "showCloseMtsnValue":        false,
            "author":                    null,
            "showAuthorValue":           false,
            "authTitle":                 null,
            "showAuthTitleValue":         false,
            "businessUnit":              this.userData.businessUnit,
            "showBlankApprovalValue":    false,
            "showBlankClosureValue":     false,
            "pageHeaderMtsn":            0,
            "pageFooterMtsn":            0,
            "addPageHeaderValue":        false,
            "addPageFooterValue":        false,
            "introText":                 null,
            "introTextUpdated":          false,
            "closeText":                 null,
            "closeTextUpdated":          false,
            "pageHeaderText":            null,
            "pageHeaderTextUpdated":     false,
            "pageFooterText":            null,
            "pageFooterTextUpdated":     false
        };
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "apqRptType":    this.domain.currentSelectedRecord.apqRptType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.apqProcessReportTypeService.deleteApqProcessReportRecord(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                index = this.domain.apqProcessReportTypeGridResults.findIndex(item => item.apqRptType === this.domain.currentSelectedRecord.apqRptType);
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
        this.domain.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            "apqProcessReportRecord": this.domain.currentSelectedRecord,
            "businessUnit":          this.domain.currentSelectedRecord.businessUnit,
            "isNew":                 this.domain.newRecord
        };
        if (!params.apqProcessReportRecord.apqRptType) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (params.apqProcessReportRecord.apqRptTypeOrder == null) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.apqProcessReportTypeService.updateSaveApqProcessReportRecord(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecordOriginalData = data.apqProcessReportRecord;
                    this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.domain.updateApqProcessReportTypeGridData();
                    this.domain.clearFlags();
                    this.scope.$broadcast("APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED");
                }
            });
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.domain.clearFlags();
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
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            }
        }
        return doLogout;
    }
}

export default ApqProcessReportTypeController;
