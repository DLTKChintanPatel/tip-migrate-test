// LINT_TAG C596816F63FB10AE36761F6EB41F945192ECB81FF04D2C4497E417BF2609D993
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class ManufacturerController extends ComponentController {
    constructor(name, manufacturerService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = manufacturerDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.manufacturerService = manufacturerService;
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
        if (!this.$state.previousState.name.includes("app.codemaintenance.manufacturer")) {
            this.domain.clear();
        }
        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess("MDfrmManufacturer953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap["MDfrmManufacturer953"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
        this.issuingAgencyCodeOptions = [ '', 'D', 'LB', 'LD', 'LH', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentManufacturerGridResults && this.domain.currentManufacturerGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentManufacturerGridResults && this.domain.currentManufacturerGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentManufacturerGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentManufacturerGridResults && this.domain.currentManufacturerGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentManufacturerGridResults && this.domain.currentManufacturerGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentManufacturerGridResults.length - 1;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('MANUFACTURER_RECORD_CHANGED');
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
        return this.domain.saveDataDisable && this.domain.currentManufacturerGridResults.length && this.domain.currentRecordIndex != this.domain.currentManufacturerGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentManufacturerGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.confirmDelete = this.deleteSelectedRecord;
        angular.element("#cmWarningDelete").modal('show');
    }
    openReactiveConfirmModel() {
        let message = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        message = message.replace("%1%", this.vari[0].MANUFACTURER);
        this.warningMessage = message;
        this.confirmDelete = this.reactivateSelectedRecord;
        angular.element("#cmWarningDelete").modal('show');
    }
    reactivateSelectedRecord() {
        this.deleteSelectedRecord(true);
    }

    deleteSelectedRecord(reactivate) {
        let params = {
            "manufacturer": {
                ...this.domain.currentSelectedRecord,
                "RStatus": reactivate ? 'A' : 'I'
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        false
        };

        this.manufacturerService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningManufacturer').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentManufacturerGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentManufacturerGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentManufacturerGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_MANUFACTURER_RECORD');
    }

    createNewManufacturer() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.manufacturer.manufacturerformview');
        this.segmentScope.$broadcast('CREATE_MANUFACTURER_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_MANUFACTURER_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_MANUFACTURER_CHANGES');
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
        angular.element('#warningManufacturer').modal('show');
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

export default ManufacturerController;
