// LINT_TAG 6FEE41DC7D763AB0981688B6D1D0B87FF6D2FFDFA7A38CFB5069A7EBD9366ED0
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class ChProcessReportTypeController extends ComponentController {
    constructor(name, chProcessReportTypeService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.chProcessReportTypeService = chProcessReportTypeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = chProcessReportTypeDomain;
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

        if (!this.$state.previousState.name.includes("app.chprocessreporttype")) {
            this.domain.clear();
        }
    }

    setIsReadOnlyValue() {
        if (this.userData.menuAccessMap.CHfrmChProcessRptSetup506 && this.userData.menuAccessMap.CHfrmChProcessRptSetup506.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setIsReadOnlyValue();
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    prevRecord() {
        if (this.domain.chProcessReportTypeGridResults && this.domain.chProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.chProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.chProcessReportTypeGridResults && this.domain.chProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.chProcessReportTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.chProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.chProcessReportTypeGridResults && this.domain.chProcessReportTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.chProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.chProcessReportTypeGridResults && this.domain.chProcessReportTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.chProcessReportTypeGridResults.length - 1;
            this.setRecord(this.domain.chProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.chProcessReportTypeGridData.length || this.domain.currentRecordIndex == this.domain.chProcessReportTypeGridData.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.chProcessReportTypeGridData.length || !this.domain.currentRecordIndex;
    }

    disableAdd() {
        return (this.domain.recordEdited || this.userData.menuAccessMap.CHfrmChProcessRptSetup506 == null || this.userData.menuAccessMap.CHfrmChProcessRptSetup506.accessType != 'E');
    }

    disableDelete() {
        return (!this.isSameBU() || this.domain.recordEdited || this.domain.isScreenReadOnly);
    }

    disableSaveOrCancel() {
        return (!this.isSameBU() || !this.domain.recordEdited || this.domain.isScreenReadOnly);
    }

    isSameBU() {
        return (this.userData && this.domain && this.domain.currentSelectedRecord && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit);
    }

    createNewChProcessReportType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewChProcessReportType();
        this.setIsReadOnlyValue();
        this.$state.go('app.chprocessreporttype.chprocessreporttypegeneral');
    }

    getNewChProcessReportType() {
        return {
            "showIdentificationValue":  false,
            "showProductValue":         false,
            "showBlankProductValue":    false,
            "showComplaintValue":       false,
            "showBlankComplaintValue":  false,
            "showEvaluationValue":      false,
            "showBlankEvaluationValue": false,
            "showApprovalsValue":       false,
            "showBlankApprovalValue":   false,
            "showCauseCaValue":         false,
            "showBlankCauseCaValue":    false,
            "showClosureValue":         false,
            "showBlankClosureValue":    false,
            "showActionHistValue":      false,
            "showAuthorValue":          false,
            "showAuthorTitleValue":     false,
            "showClosingValue":         false,
            "addPageFooterValue":       false,
            "addPageHeaderValue":       false,
            "showReportTitleValue":     false,
            "showAttentionValue":       false,
            "showIntroductionValue":    false,
            "chRptIntExt":              'I',
            "businessUnit":             this.userData.businessUnit
        };
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_TYPE_WITH_RELATIONS_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "chProcessReport": this.domain.currentSelectedRecord,
            "isDeleting":      true,
            "businessUnit":    this.domain.currentSelectedRecord.businessUnit
        };
        this.chProcessReportTypeService.updateSaveChProcessReport(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.chProcessReportTypeGridData.length > 0) {
            let index = this.domain.chProcessReportTypeGridData.findIndex(item => item.chRptType === this.domain.currentSelectedRecord.chRptType);
            if (index != -1) {
                this.domain.chProcessReportTypeGridData.splice(index, 1);
                index = this.domain.chProcessReportTypeGridResults.findIndex(item => item.chRptType === this.domain.currentSelectedRecord.chRptType);
                this.domain.chProcessReportTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.chProcessReportTypeGridResults.length > 0) {
                    if (this.domain.chProcessReportTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.chProcessReportTypeGridResults[this.domain.currentRecordIndex]);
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
            "chProcessReport": this.domain.currentSelectedRecord,
            "businessUnit":    this.domain.currentSelectedRecord.businessUnit,
            "isNew":           this.domain.newRecord
        };
        if (!params.chProcessReport.chRptType) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (params.chProcessReport.chRptTypeOrder == null) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.chProcessReportTypeService.updateSaveChProcessReport(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecordOriginalData = data.chProcessReport;
                    this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.domain.updateChProcessReportTypeGridData();
                    this.domain.clearFlags();
                    this.scope.$broadcast("CA_PROCESS_REPORT_TYPE_RECORD_CHANGED");
                }
            });
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.domain.clearFlags();
        this.scope.$broadcast('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED');
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let chProcessReportTabList = [
            'chProcessReportTypeIntroduction',
            'chProcessReportTypeGeneral',
            'chProcessReportTypeBodyAndClosing'
        ];
        if (chProcessReportTabList.indexOf(this.name) != -1) {
            let allowedState = [
                'app.chprocessreporttype.chprocessreporttypeintroduction',
                'app.chprocessreporttype.chprocessreporttypegeneral',
                'app.chprocessreporttype.chprocessreporttypebodyandclosing'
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

export default ChProcessReportTypeController;
