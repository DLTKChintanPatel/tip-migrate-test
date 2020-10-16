// LINT_TAG F099CC12576D519010C07FB83EC2ABF8984A4CB86AE5AC23A26F84488721457D
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class InspectionLevelController extends ComponentController {
    constructor(name, inspectionLevelService, dataService, $state, inspectionLevelDomain, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = inspectionLevelDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.inspectionLevelService = inspectionLevelService;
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

        if (!this.$state.previousState.name.includes("app.codemaintenance.inspectionlevel")) {
            this.domain.clear();
        }

        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess("MDfrmInspectionLevel953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap["MDfrmInspectionLevel953"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentInspectionLevelGridResults && this.domain.currentInspectionLevelGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentInspectionLevelGridResults && this.domain.currentInspectionLevelGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentInspectionLevelGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentInspectionLevelGridResults && this.domain.currentInspectionLevelGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentInspectionLevelGridResults && this.domain.currentInspectionLevelGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentInspectionLevelGridResults.length - 1;
            this.setRecord(this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('INSPECTION_LEVEL_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentInspectionLevelGridResults.length && this.domain.currentRecordIndex != this.domain.currentInspectionLevelGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentInspectionLevelGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_SELECTED_INSPECTION_LEVEL_RECORD;
        angular.element("#cmWarningDelete").modal('show');
    }

    deleteSelectedRecord() {
        if (this.domain.currentSelectedRecord.tipDefault == 'T') {
            this.warningMessage = this.getVariMessage('CANNOT_DELETE_A_TIP_DEFAULT_INSPECTION_LEVEL');
            angular.element('#warningInspectionLevel').modal("show");
            return;
        }
        let params = {
            "inspectionLevel": {
                ...this.domain.currentSelectedRecord,
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        false,
            "isDeleting":   true
        };

        this.inspectionLevelService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningInspectionLevel').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentInspectionLevelGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentInspectionLevelGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentInspectionLevelGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentInspectionLevelGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_INSPECTION_LEVEL_RECORD');
    }

    createNewInspectionLevel() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.inspectionlevel.inspectionlevelformview');
        this.segmentScope.$broadcast('CREATE_INSPECTION_LEVEL_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_INSPECTION_LEVEL_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_INSPECTION_LEVEL_CHANGES');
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
        angular.element('#warningInspectionLevel').modal('show');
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

export default InspectionLevelController;
