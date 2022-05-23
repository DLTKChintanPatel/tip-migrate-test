// LINT_TAG 2E4D0CDE02D835BCF79D3C37CB092C1D6F7D1B4E3D2506AAA65AA4D723D1F8CB
'use strict';
import CodeMaintenanceController from '../codeMaintenance.controller';

class PartCriticalityCodeController extends CodeMaintenanceController {
    partCriticalityCodeService: any;
    domain: any;
    scope: any;
    timeout: any;
    messageDialogBoxService: any;
    constructor(name, partCriticalityCodeService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, partCriticalityCodeDomain, $state, $stateParams, $q, $scope);
        this.partCriticalityCodeService = partCriticalityCodeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = partCriticalityCodeDomain;
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.$state.previousState.name.includes("app.codemaintenance.partcriticalitycode")) {
            this.domain.clear();
        }
        console.log("PartCriticalityCode:", this);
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
            if (doLogout === undefined) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.setAccess();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmPartCriticalityCode953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmPartCriticalityCode953 && this.userData.menuAccessMap.MDfrmPartCriticalityCode953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.RStatus != "I") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    allowNext() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.scope.$broadcast('PART_CRITICALITY_CODE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivatePartCriticality();
                }
            });
    }

    reactivatePartCriticality() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PART_CRITICALITY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivatePartCriticality();
                }
            });
    }

    deleteOrReactivatePartCriticality() {
        let params = {
            "partCriticality": this.domain.currentSelectedRecord,
            "businessUnit":    this.domain.currentSelectedRecord.businessUnit,
            "isReactivating":  this.domain.currentSelectedRecord.RStatus === "I" ? true : false
        };
        if (this.domain.currentSelectedRecord.RStatus === "A") {
            this.domain.currentSelectedRecord.RStatus = "I";
        } else {
            this.domain.currentSelectedRecord.RStatus = "A";
        }
        this.partCriticalityCodeService.saveOrUpdatePartCriticality(params).then(data => {
            if (data.message) {
                if (this.domain.currentSelectedRecord.RStatus === "A") {
                    this.domain.currentSelectedRecord.RStatus = "I";
                }
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message];
                warningMessage = warningMessage.replace("%1%", this.vari[0].PART_CRITICALITY_CODE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter((item) => item !== this.domain.currentSelectedRecord);
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.scope.$broadcast('PART_CRITICALITY_CODE_RECORD_CHANGED');
    }

    createNewPartCriticalityCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.scope.$broadcast('PART_CRITICALITY_CODE_RECORD_CHANGED');
        this.$state.go('app.codemaintenance.partcriticalitycode.partcriticalitycodeformview');
    }

    cancelChanges() {
        this.clearFlags();
        this.scope.$broadcast('PART_CRITICALITY_CODE_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.scope.$broadcast('SAVE_PART_CRITICALITY_CODE_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
}

export default PartCriticalityCodeController;
