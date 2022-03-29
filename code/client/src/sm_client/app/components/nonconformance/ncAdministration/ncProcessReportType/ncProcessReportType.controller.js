// LINT_TAG 634C89D1DA3753E12C14D828D786DC65DA5821BCA0D4469EAA32A9F43500084
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class NcProcessReportTypeController extends ComponentController {
    constructor(name, dataService, ncprocessreporttypedomain, ncprocessreporttypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, ncprocessreporttypedomain);
        this.domain = ncprocessreporttypedomain;
        this.ncprocessreporttypeservice = ncprocessreporttypeservice;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.domain.viewOnly = !this.userData.menuAccessMap["NCfrmNcProcessRptSetup372"] || this.userData.menuAccessMap["NCfrmNcProcessRptSetup372"].accessType !== 'E';

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("ncProcessReportTypeList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record, headerMemo, headerEdited, introductionMemo, introductionEdited, closingMemo, closingEdited, footerMemo, footerEdited) {
        let params = {
            "isNew":              this.domain.newRecord,
            "delete":             false,
            "processRecord":      record,
            "headerMemo":         headerMemo,
            "headerEdited":       headerEdited,
            "introductionMemo":   introductionMemo,
            "introductionEdited": introductionEdited,
            "closingMemo":        closingMemo,
            "closingEdited":      closingEdited,
            "footerMemo":         footerMemo,
            "footerEdited":       footerEdited,
            "businessUnit":       this.userData.businessUnit,
        };

        this.dataService.saveUpdateNcProcessReportType( params )
            .then( data => {
                $log.info( 'saveUpdateNcProcessReportType: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_NC_PROCESS_REPORT_TYPE" ) {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_NC_PROCESS_REPORT_TYPE);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.processRecord;
                    this.addOrUpdateToGridList();
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
    }

    addOrUpdateToGridList() {
        if ( this.domain.newRecord ) {
            this.domain.originalGridData.push(this.domain.currentSelectedRecord);
            this.domain.currentProcessReportGridResults.push(this.domain.currentSelectedRecord);
            this.domain.currentRecordIndex = ( this.domain.currentProcessReportGridResults.length - 1 );
        } else {
            let index = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'ncProcessReportPk');
            if (index >= 0) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }

            this.domain.currentRecordIndex = this.findIndexFromList(this.domain.currentProcessReportGridResults, this.domain.currentSelectedRecord, 'ncProcessReportPk');
            if (this.domain.currentRecordIndex >= 0) {
                this.domain.currentProcessReportGridResults[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
            }
        }
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#ncTypeWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":              false,
            "delete":             true,
            "processRecord":      this.domain.currentSelectedRecord,
            "headerMemo":         "",
            "headerEdited":       false,
            "introductionMemo":   "",
            "introductionEdited": false,
            "closingMemo":        "",
            "closingEdited":      false,
            "footerMemo":         "",
            "footerEdited":       false,
            "businessUnit":       this.userData.businessUnit,
        };

        this.dataService.saveUpdateNcProcessReportType( params )
            .then( data => {
                $log.info( 'saveUpdateNcProcessReportType: ', data );
                if ( data.data.message ) {
                    if (data.data.message == "NC_REPORT_USED_IN_TYPE") {
                        this.warningMessage = this.vari[0].NC_REPORT_USED_IN_TYPE.replace("%1%", data.data.typeList);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.removeFromGrid();
                    if (this.domain.currentProcessReportGridResults.length > 0) {
                        this.setRecord(this.domain.currentProcessReportGridResults[this.domain.currentRecordIndex]);
                        this.domain.saveCancel();
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                    }
                }
            } );
    }

    removeFromGrid() {
        this.domain.currentProcessReportGridResults.splice(this.domain.currentRecordIndex, 1);
        let deleteIndex = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'ncProcessReportPk');
        if (deleteIndex >= 0) {
            this.domain.originalGridData.splice(deleteIndex, 1);
            if (this.domain.currentProcessReportGridResults.length == 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = null;
            } else if (this.domain.currentRecordIndex == this.domain.currentProcessReportGridResults.length) {
                this.domain.currentRecordIndex--;
            }
        }
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('RECORD_CHANGED');
            } else {
                this.domain.saveCancel();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('RECORD_CHANGED');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.domain.currentSelectedRecord = this.getNewNcProcessReportType();
        this.navToGeneralTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    getNewNcProcessReportType() {
        return {
            "businessUnit":           this.userData.businessUnit,
            "addPageHeader":          "F",
            "addPageFooter":          "F",
            "allowReportNew":         "T",
            "allowReportSpr":         "T",
            "allowReportWpd":         "T",
            "allowReportWca":         "T",
            "allowReportWd":          "T",
            "allowReportWa":          "T",
            "allowReportWcl":         "T",
            "allowReportCls":         "T",
            "allowReportVd":          "T",
            "defaultPopupCheckbox":   "F",
            "excludeProcessingDates": "F",
            "groupReportBy":          "S",
            "ncRptIntExt":            "I",
            "ncEnableSupEmailDest":   "F",
            "printTaskPlanEnd":       "F",
            "reportIdType":           "F",
            "showActionHist":         "F",
            "showApprovals":          "F",
            "showAttention":          "F",
            "showAuthor":             "F",
            "showAuthTile":           "F",
            "showBlankWcl":           "F",
            "showBlankWa":            "F",
            "showBlankWd":            "F",
            "showBlankWca":           "F",
            "showCloseMtsn":          "F",
            "showCauseCa":            "F",
            "showClosure":            "F",
            "showCreatePre":          "F",
            "showDisposition":        "F",
            "showIdentification":     "F",
            "showIntroMtsn":          "F",
            "showInvestigationText":  "F",
            "showPartCost":           "F",
            "showReportTitle":        "F",
            "suppressSubassy":        "F",
            "pageHeaderMtsn":         0,
            "pageFooterMtsn":         0,
            "introMtsn":              0,
            "closeMtsn":              0,
            "dfltCustomerReportable": "F"
        };
    }

    prevRecord() {
        if (this.domain.currentProcessReportGridResults && this.domain.currentProcessReportGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentProcessReportGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentProcessReportGridResults && this.domain.currentProcessReportGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentProcessReportGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentProcessReportGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentProcessReportGridResults && this.domain.currentProcessReportGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentProcessReportGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentProcessReportGridResults && this.domain.currentProcessReportGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentProcessReportGridResults.length - 1;
            this.setRecord(this.domain.currentProcessReportGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentProcessReportGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentProcessReportGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentProcessReportGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.ncprocessreporttype.ncprocessreporttypelist');
    }

    navToGeneralTab() {
        this.$state.go('app.ncprocessreporttype.ncprocessreporttypegeneral');
    }

    navToBodyTab() {
        this.$state.go('app.ncprocessreporttype.ncprocessreporttypebody');
    }

    navToIntroductionTab() {
        this.$state.go('app.ncprocessreporttype.ncprocessreporttypeinstruction');
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let caProcessReportTabList = [
            'ncProcessReportTypeIntroduction',
            'ncProcessReportTypeGeneral',
            'ncProcessReportTypeBody'
        ];
        if (caProcessReportTabList.indexOf(this.name) != -1) {
            let allowedState = [
                'app.ncprocessreporttype.ncprocessreporttypeintroduction',
                'app.ncprocessreporttype.ncprocessreporttypegeneral',
                'app.ncprocessreporttype.ncprocessreporttypebody'
            ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    isMemoesViewOnly() {
        return this.domain.viewOnly || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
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
export default NcProcessReportTypeController;
