// LINT_TAG 424C8797BD65F28F911C37EF3CC2CE06526C8F243CE866B3CEC7D458BBD170EF
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class MDTaskCodeController extends CodeMaintenanceController {
    constructor(name, dataService, mdTaskCodeDomain, mdTaskCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, mdTaskCodeDomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = mdTaskCodeDomain;
        this.Scope = $scope;
        this.$state = $state;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.userData = this.dataService.getUser().getUserData();
        this.mdTaskCodeService = mdTaskCodeService;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        this.domain.disableNavigation = true;
        this.domain.disableDelete = true;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("MDfrmGTaskCodes953", "NOT_AUTHORIZED");

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', ( ) => {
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

        if ($stateParams.module && $stateParams.module != this.domain.fromModule) {
            this.domain.clear();
            this.domain.fromModule = $stateParams.module;
            this.setDefaultFieldValues();
        }

        this.setAccess();
    }

    setDefaultFieldValues() {
        if (this.domain.fromModule == 'DM') {
            this.domain.queryData.appliesToDM = true;
        } else if (this.domain.fromModule == 'APQ') {
            this.domain.queryData.appliesToAPQ = true;
        }
    }

    setAccess() {
        if (this.userData.menuAccessMap.MDfrmGTaskCodes953 && this.userData.menuAccessMap.MDfrmGTaskCodes953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.originalGridDataResults.length || this.domain.currentRecordIndex == this.domain.originalGridDataResults.length - 1 || this.domain.disableNavigation;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.originalGridDataResults.length || !this.domain.currentRecordIndex || this.domain.disableNavigation;
    }

    disableAdd() {
        return this.domain.recordEdited || this.userData.menuAccessMap.MDfrmGTaskCodes953 == null || this.userData.menuAccessMap.MDfrmGTaskCodes953.accessType != 'E';
    }

    disableDelete() {
        return this.domain.recordEdited || this.domain.isScreenReadOnly || this.domain.disableDelete;
    }

    disableSaveOrCancel() {
        return !this.domain.recordEdited || this.domain.isScreenReadOnly;
    }

    disableReactivate() {
        return !(this.userData.menuAccessMap.MDfrmGTaskCodes953 && this.userData.menuAccessMap.MDfrmGTaskCodes953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('I');
                }
            });
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TASK_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('A');
                }
            });
    }

    deleteOrReactivateSelectedRecord(rStatus) {
        let params = {
            "gtaskCode": {
                ...this.domain.currentSelectedRecord,
                "rstatus": rStatus
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        false
        };

        if (rStatus == "A") {
            params.isReactivating = true;
        }

        this.mdTaskCodeService.updateSaveMdTaskCode(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TASK_CODE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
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
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    createNewTaskCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.Scope.$broadcast('RECORD_CHANGED');
        this.$state.go('app.codemaintenance.mdtaskcode.mdtaskcodeformview');
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.clearFlags();
            this.Scope.$broadcast('RECORD_CHANGED');
        });
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.Scope.$broadcast('SAVE_CHANGES');
        });
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
}

export default MDTaskCodeController;
