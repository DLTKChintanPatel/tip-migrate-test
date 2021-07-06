// LINT_TAG 8AF3CDC2DEF2D5BE3E4BEF443472B48F2FD98F939884760EA727D4F08B26BA1
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CharManagementController extends ComponentController {
    constructor(name, charManagementService, dataService, $state, charManagementDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.charManagementService = charManagementService;
        this.dataService = dataService;
        this.domain = charManagementDomain;
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage(this.timeout);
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
    }

    create() {
        this.attachedDocuments = [];
        this.documentNames = [];
        let self = this;
        if (this.inputElem == null) {
            this.inputElem = document.createElement("INPUT");
            this.inputElem.setAttribute("type", "file");
            this.inputElem.setAttribute("ng-model", "file");
            this.inputElem.setAttribute("multiple", "true");
            this.inputElem.addEventListener('change', function (evt) {
                self.domain.fileRef = evt.target.files[0];
                self.initNewRecord(self, self.domain.fileRef.name);
            }, false);
        }
        this.inputElem.click();
    }

    initNewRecord(self, fileName) {
        self.charManagementRecord = {
            "drawingNo":        "",
            "drawingRev":       "",
            "firstarticle":     "F",
            "lotByLot":         "T",
            "engineering":      "F",
            "periodicInsp":     "F",
            "appliesToCertify": "F",
            "sourceInsp":       "F",
            "periodType":       "N",
            "fileName":         fileName,
            "businessUnit":     self.userData.businessUnit
        };

        self.domain.currentSelectedRecord = angular.copy(self.charManagementRecord);
        self.domain.newRecord = true;
        self.domain.recordEdited = true;
        self.navigateToFormView({}, 'CREATE_NEW');
        self.scope.$broadcast('CREATE_NEW');
    }

    saveChanges() {
        this.scope.$broadcast('SAVE_RECORD');
    }

    saveDataCompleted(charManagementRecord, insertNewRecord) {
        this.resetEditFlags();
        if (!this.objectIsEmpty(charManagementRecord)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(charManagementRecord);
            }
            this.updateSelectedListRow(charManagementRecord);
        }
    }

    resetEditFlags() {
        this.domain.newRecord = false;
        this.domain.recordEdited = false;
    }

    insertRecordIntoGrid(charManagementRecord) {
        this.domain.originalGridData.push(charManagementRecord);
        this.domain.charManagementListGridData.push(charManagementRecord);
        this.domain.currentRecordIndex = this.domain.charManagementListGridData.length - 1;
    }

    updateSelectedListRow(charManagementRecord) {
        let selectedListRow = this.domain.currentSelectedRecord;
        if (this.objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, charManagementRecord);
        let matchFunction = (cmRec1, cmRec2) =>  cmRec1.gCharManagementPk == cmRec2.gCharManagementPk;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), charManagementRecord, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), charManagementRecord, matchFunction);
        this.domain.currentSelectedRecord = selectedListRow;
    }

    findAndMergeRecordOnList(list, record, match = (a, b) => false ) {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    getCurrentGridRecords() {
        if (!this.domain.charManagementListGridData) {
            this.domain.charManagementListGridData = [];
        }
        return this.domain.charManagementListGridData;
    }

    getOriginalGridRecords() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        return this.domain.originalGridData;
    }

    navigateToFormView (stateParams = {}, alternateBroadcastMessage = null) {
        if (this.objectIsEmpty(stateParams) && this.$state.current.name.includes('app.charmanagement.charmanagementformview')) {
            if (alternateBroadcastMessage) {
                this.scope.$broadcast(alternateBroadcastMessage);
            }
        } else {
            this.$state.go('app.charmanagement.charmanagementformview', stateParams);
        }
    }

    navigateToList () {
        this.$state.go('app.charmanagement.charmanagementlist');
    }

    cancelChanges() {
        this.resetEditFlags();
    }

    allowPrev() {
        return (this.domain.charManagementListGridData && !this.domain.recordEdited && this.domain.currentRecordIndex > 0);
    }

    allowNext() {
        return (this.domain.charManagementListGridData && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.charManagementListGridData.length - 1 ) );
    }

    canCreateApqRecord() {
        return !this.domain.recordEdited && this.domain.userHasEditAccess;
    }

    canDeleteApqRecord() {
        return !this.domain.recordEdited && this.domain.userHasEditAccess && !this.objectIsEmpty(this.domain.currentSelectedRecord);
    }

    prevRecord() {
        this.navigateApqRecord(-1);
    }

    nextRecord() {
        this.navigateApqRecord(1);
    }

    firstRecord() {
        this.navigateApqRecord(0);
    }

    lastRecord() {
        this.navigateApqRecord(this.domain.currentGridResults.length);
    }

    navigateApqRecord(indexMove) {
        if (this.domain.currentGridResults) {
            if ( indexMove == 0 ) {
                this.selectApqGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectApqGridRow(this.domain.currentGridResults.length - 1);
            } else {
                this.selectApqGridRow(this.domain.currentApqRecordIndex + indexMove);
            }
        }
    }

    selectApqGridRow(index) {
        if (index > -1) {
            this.domain.currentRecordIndex = index;
            this.domain.currentSelectedRecord = this.domain.charManagementListGridData[this.domain.currentRecordIndex];
        }
    }
}

export default CharManagementController;
