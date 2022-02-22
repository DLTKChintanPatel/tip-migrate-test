// LINT_TAG 84AF147B117F2C70359E17858CF82FF2EBBD567902B3D45A27FF2005ADDD4E61
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class EndUsePartModelController extends ComponentController {
    constructor(name, endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = endUsePartModelDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.endUsePartModelService = endUsePartModelService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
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

        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["MDfrmGModelNumber953"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentEndUsePartModelGridResults && this.domain.currentEndUsePartModelGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentEndUsePartModelGridResults && this.domain.currentEndUsePartModelGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentEndUsePartModelGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentEndUsePartModelGridResults && this.domain.currentEndUsePartModelGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentEndUsePartModelGridResults && this.domain.currentEndUsePartModelGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentEndUsePartModelGridResults.length - 1;
            this.setRecord(this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('END_USE_PART_MODEL_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canReactivate() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentEndUsePartModelGridResults.length && this.domain.currentRecordIndex != this.domain.currentEndUsePartModelGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentEndUsePartModelGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element("#cmWarningDelete").modal('show');
    }

    reactivateSelectedRecord() {
        this.deleteSelectedRecord(true);
    }

    deleteSelectedRecord(reactivate) {
        let params = {
            "endUsePartModel": {
                ...this.domain.currentSelectedRecord,

                "rstatus": reactivate ? 'A' : 'I',
            },
            "isNew":          false,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": reactivate == true
        };

        this.endUsePartModelService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                this.domain.currentSelectedRecord.rstatus = reactivate ? "I" : "A";
                //DUPLICATE_RECORD_IN_OTHER_BU
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].END_USE_PART_MODEL);
                this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                angular.element('#warningEndUsePartModel').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentEndUsePartModelGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentEndUsePartModelGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentEndUsePartModelGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_END_USE_PART_MODEL_RECORD');
    }

    createNewEndUsePartModel() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.endusepartmodel.endusepartmodelformview');
        this.segmentScope.$broadcast('CREATE_END_USE_PART_MODEL_RECORD');
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.clearDomainFlags();
            this.segmentScope.$broadcast('CANCEL_END_USE_PART_MODEL_CHANGES');
        });
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.segmentScope.$broadcast('SAVE_END_USE_PART_MODEL_CHANGES');
        });
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        angular.element('#warningEndUsePartModel').modal('show');
    }

    showWarningMessage(msgKey) {
        return this.messageDialogBoxService.show(this.getVariMessage(msgKey), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningDepartment').modal('show');
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default EndUsePartModelController;
