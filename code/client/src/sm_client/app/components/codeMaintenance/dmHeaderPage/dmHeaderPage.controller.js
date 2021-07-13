// LINT_TAG B85E68A3587CEE1459B9DB1A5F5319773BE3B2B7638D3BB9F2740D756F85D602
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class DmHeaderPageController extends ComponentController {
    constructor(name, dmHeaderPageService, dataService, $state, dmHeaderPageDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.dmHeaderPageService = dmHeaderPageService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = dmHeaderPageDomain;
        this.Scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.setIsReadOnlyValue();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.validateUnAuthorizedAccess("DMfrmDMRptSetup651", "NOT_AUTHORIZED");

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        if (!this.$state.previousState.name.includes('app.dmheaderpage')) {
            this.domain.clear();
        }
    }

    setIsReadOnlyValue() {
        if (this.userData.menuAccessMap.DMfrmDMRptSetup651 &&
            this.userData.menuAccessMap.DMfrmDMRptSetup651.accessType == 'E' && this.domain.currentSelectedRecord
            && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setIsReadOnlyValue();
        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('DM_HEADER_PAGE_RECORD_CHANGED');
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    prevRecord() {
        if (this.domain.dmHeaderPageGridResults && this.domain.dmHeaderPageGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.dmHeaderPageGridResults && this.domain.dmHeaderPageGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.dmHeaderPageGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.dmHeaderPageGridResults && this.domain.dmHeaderPageGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.dmHeaderPageGridResults && this.domain.dmHeaderPageGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.dmHeaderPageGridResults.length - 1;
            this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.dmHeaderPageGridResults.length - 1;
    }

    createNewDmHeaderPage() {
        this.domain.newRecord = true;
        this.dataModified();
        this.domain.currentSelectedRecord = this.getNewDmHeaderPage();
        this.$state.go('app.dmheaderpage.dmheaderpagegeneral');
    }

    getNewDmHeaderPage() {
        return {
            "rptHeader":           null,
            "dmProcessReportPk":   null,
            "rptOrder":            null,
            "dfltLinesHeader":     0,
            "dfltLinesBody":       0,
            "dfltLinesFooter":     0,
            "showReportTitle":     false,
            "reportTitle":         null,
            "showAuthor":          false,
            "showOwner":           false,
            "showTitle":           false,
            "showProject":         false,
            "showType":            false,
            "showCategory":        false,
            "showDepartment":      false,
            "showRevision":        false,
            "showDateReleased":    false,
            "addPageHeader":       false,
            "addPageFooter":       false,
            "showApprovals":       false,
            "businessUnit":        this.userData.businessUnit,
            "reportApprovalType":  'T',
            "pageHeaderMtsn":      0,
            "pageFooterMtsn":      0,
            "showChkoutinDetails": false,
            "showDmRevision":      false,
            "pageHeaderText":      null,
            "pageFooterText":      null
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
            "dmProcessReportPk": this.domain.currentSelectedRecord.dmProcessReportPk,
            "rptHeader":         this.domain.currentSelectedRecord.rptHeader,
            "businessUnit":      this.domain.currentSelectedRecord.businessUnit
        };
        this.dmHeaderPageService.deleteDmHeaderPage(params).then(data => {
            if (data.message && data.message !== 'RECORD_DELETED') {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.vari[0].DELETE_RECORD_CONFIRM);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.dmHeaderPageGridData.length > 0) {
            let index = this.domain.dmHeaderPageGridData.findIndex(item => item.rptHeader === this.domain.currentSelectedRecord.rptHeader);
            if (index != -1) {
                this.domain.dmHeaderPageGridData.splice(index, 1);
                index = this.domain.dmHeaderPageGridResults.findIndex(item => item.rptHeader === this.domain.currentSelectedRecord.rptHeader);
                this.domain.dmHeaderPageGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.dmHeaderPageGridResults.length > 0) {
                    if (this.domain.dmHeaderPageGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        this.domain.convertDataForServer(this.domain.currentSelectedRecord);
        let params = this.domain.currentSelectedRecord;
        if (!params.rptHeader) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_DOCUMENT_HEADER_PAGE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (params.rptOrder == null) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (params.dfltLinesHeader > 7 || params.dfltLinesFooter > 7 || params.dfltLinesBody > 7) {
            this.messageDialogBoxService.show(this.vari[0].HEADER_BODY_FOOTER_BLANK_LINES, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.dmHeaderPageService.updateSaveDmHeaderPage(params).then(data => {
                if (data.message && data.message !== 'RECORD_UPDATE' && data.message !== 'RECORD_SAVE') {
                    this.messageDialogBoxService.show(this.vari[0].DUPLICATE, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecordOriginalData = data.dmProcessReport;
                    this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    this.domain.updateDmHeaderPageGridData();
                    this.domain.clearFlags();
                    this.scope.$broadcast('DM_HEADER_PAGE_RECORD_CHANGED');
                }
            });
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.domain.clearFlags();
        this.scope.$broadcast('DM_HEADER_PAGE_RECORD_CHANGED');
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let dmHeaderPageTabList = [
            'dmHeaderPageGeneral',
            'dmHeaderPageBody'
        ];
        if (dmHeaderPageTabList.indexOf(this.name) != -1) {
            let allowedState = [
                'app.dmheaderpage.dmheaderpagegeneral',
                'app.dmheaderpage.dmheaderpagebody'
            ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType, event) {
        $log.info('cleanup eventType =' + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
            {
                super.cleanup();
                $log.info('goingtostate=', super.getGoingToState());
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            }
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
        }
        return doLogout;
    }
}

export default DmHeaderPageController;
