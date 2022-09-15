// LINT_TAG 994277E97231A1ADA13EB75DF027AF22F3F23770CDDC09E4494E8B1D63CC4451
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class CaProcessReportTypeController extends ComponentController {
    constructor(name, caProcessReportTypeService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.caProcessReportTypeService = caProcessReportTypeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = caProcessReportTypeDomain;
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

        if (!this.$state.previousState.name.includes("app.caprocessreporttype")) {
            this.domain.clear();
        }

        this.dataModified = () => {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
        };

        super.activate();
    }

    setIsReadOnlyValue() {
        if (this.userData.menuAccessMap.CAfrmCaProcessReport416 && this.userData.menuAccessMap.CAfrmCaProcessReport416.accessType == 'E') {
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

    prevRecord() {
        if (this.domain.caProcessReportTypeGridResults && this.domain.caProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.caProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.caProcessReportTypeGridResults && this.domain.caProcessReportTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.caProcessReportTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.caProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.caProcessReportTypeGridResults && this.domain.caProcessReportTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.caProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.caProcessReportTypeGridResults && this.domain.caProcessReportTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.caProcessReportTypeGridResults.length - 1;
            this.setRecord(this.domain.caProcessReportTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewCaProcessReportType() {
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewCaProcessReportType();
        this.$state.go('app.caprocessreporttype.caprocessreporttypegeneral');
    }

    getNewCaProcessReportType() {
        return {
            "caRptType":                 null,
            "caRptTypeOrder":            null,
            "showDiscrepancyValue":      false,
            "showCauseCaValue":          false,
            "showApprovalsValue":        false,
            "showFollowupValue":         false,
            "showClosureValue":          false,
            "showActionHistValue":       false,
            "showPartCostValue":         false,
            "showDiscrepancy":           "F",
            "showCauseCa":               "F",
            "showApprovals":             "F",
            "showFollowup":              "F",
            "showClosure":               "F",
            "showActionHist":            "F",
            "showPartCost":              "F",
            "dfltLinesHeader":           null,
            "dfltLinesBody":             null,
            "dfltLinesFooter":           null,
            "reportStyle":               "N",
            "attention":                 null,
            "showAttentionValue":        false,
            "caRptIntExt":               "I",
            "reportTitle":               null,
            "showReportTitleValue":      false,
            "introMtsn":                 0,
            "showIntroMtsnValue":        false,
            "closeMtsn":                 0,
            "showCloseMtsnValue":        false,
            "showAttention":             "F",
            "showReportTitle":           "F",
            "showIntroMtsn":             "F",
            "showCloseMtsn":             "F",
            "author":                    null,
            "showAuthorValue":           false,
            "showAuthor":                "F",
            "authTitle":                 null,
            "showAuthTileValue":         false,
            "showAuthTile":              "F",
            "businessUnit":              this.userData.businessUnit,
            "showBlankNewValue":         false,
            "showBlankWcaValue":         false,
            "showBlankWaValue":          false,
            "showBlankWflValue":         false,
            "showBlankWclValue":         false,
            "showBlankNew":              "F",
            "showBlankWca":              "F",
            "showBlankWa":               "F",
            "showBlankWfl":              "F",
            "showBlankWcl":              "F",
            "caHeaderFrom":              null,
            "caHeaderSubject":           null,
            "caHeaderCc":                null,
            "caHeaderMessage":           null,
            "caFooterMessage":           null,
            "massEmailSelection":        "R",
            "caEnableSupEmailDestValue": false,
            "caEnableSupEmailDest":      "F",
            "caHeaderReplyTo":           null,
            "pageHeaderMtsn":            0,
            "pageFooterMtsn":            0,
            "addPageHeaderValue":        false,
            "addPageFooterValue":        false,
            "addPageHeader":             "F",
            "addPageFooter":             "F",
            "introText":                 null,
            "introTextUpdated":          false,
            "closeText":                 null,
            "closeTextUpdated":          false,
            "pageHeaderText":            null,
            "pageHeaderTextUpdated":     false,
            "pageFooterText":            null,
            "pageFooterTextUpdated":     false,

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
            "caRptType":    this.domain.currentSelectedRecord.caRptType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.caProcessReportTypeService.deleteCaProcessReportRecord(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.caProcessReportTypeGridData.length > 0) {
            let index = this.domain.caProcessReportTypeGridData.findIndex(item => item.caRptType === this.domain.currentSelectedRecord.caRptType);
            if (index != -1) {
                this.domain.caProcessReportTypeGridData.splice(index, 1);
                index = this.domain.caProcessReportTypeGridResults.findIndex(item => item.caRptType === this.domain.currentSelectedRecord.caRptType);
                this.domain.caProcessReportTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.caProcessReportTypeGridResults.length > 0) {
                    if (this.domain.caProcessReportTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.caProcessReportTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        // this.domain.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            "caProcessReportRecord": this.domain.currentSelectedRecord,
            "businessUnit":          this.domain.currentSelectedRecord.businessUnit,
            "isNew":                 this.domain.newRecord
        };
        if (!params.caProcessReportRecord.caRptType) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (params.caProcessReportRecord.caRptTypeOrder == null) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caProcessReportTypeService.updateSaveCaProcessReportRecord(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecordOriginalData = data.caProcessReportRecord;
                    // this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.domain.updateCaProcessReportTypeGridData();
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
        let caProcessReportTabList = [
            'caProcessReportTypeIntroduction',
            'caProcessReportTypeGeneral',
            'caProcessReportTypeBodyAndClosing'
        ];
        if (caProcessReportTabList.indexOf(this.name) != -1) {
            let allowedState = [
                'app.caprocessreporttype.caprocessreporttypeintroduction',
                'app.caprocessreporttype.caprocessreporttypegeneral',
                'app.caprocessreporttype.caprocessreporttypebodyandclosing'
            ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    allowPrev () {
        return ( this.domain.caProcessReportTypeGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.caProcessReportTypeGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.caProcessReportTypeGridData.length - 1 ) ) ? true : false;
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

export default CaProcessReportTypeController;
