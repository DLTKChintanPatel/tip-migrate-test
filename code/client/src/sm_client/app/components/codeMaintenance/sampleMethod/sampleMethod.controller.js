// LINT_TAG 41262CABB11BE913E925AFACE57A1D610198CD4F2D91C432B0645210DD4C32D8
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class SampleMethodController extends ComponentController {
    constructor(name, sampleMethodService, dataService, $state, sampleMethodDomain, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = sampleMethodDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.sampleMethodService = sampleMethodService;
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

        if (!this.$state.previousState.name.includes("app.codemaintenance.samplemethod")) {
            this.domain.clear();
        }

        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess("MDfrmSampleMethod953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap["MDfrmSampleMethod953"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodGridResults && this.domain.currentSampleMethodGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodGridResults && this.domain.currentSampleMethodGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSampleMethodGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodGridResults && this.domain.currentSampleMethodGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodGridResults && this.domain.currentSampleMethodGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSampleMethodGridResults.length - 1;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('SAMPLE_METHOD_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodGridResults.length && this.domain.currentRecordIndex != this.domain.currentSampleMethodGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_SELECTED_SAMPLE_METHOD_RECORD;
        angular.element("#cmWarningDelete").modal('show');
    }

    deleteSelectedRecord() {
        if (this.domain.currentSelectedRecord.tipDefault == 'T') {
            this.warningMessage = this.getVariMessage('CANNOT_DELETE_A_TIP_DEFAULT_SAMPLE_METHOD');
            angular.element('#warningSampleMethod').modal("show");
            return;
        }
        let params = {
            "sampleMethod": {
                ...this.domain.currentSelectedRecord,
                "samplForRiTrace": this.domain.currentSelectedRecord.samplForRiTrace ? 'T' : 'F',
                "samplForIpTrace": this.domain.currentSelectedRecord.samplForIpTrace ? 'T' : 'F',
            },
            "isNew":        false,
            "isDeleting":   true,
            "businessUnit": this.userData.businessUnit
        };

        this.sampleMethodService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningSampleMethod').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentSampleMethodGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentSampleMethodGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentSampleMethodGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_SAMPLE_METHOD_RECORD');
    }

    createNewSampleMethod() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.samplemethod.samplemethodformview');
        this.segmentScope.$broadcast('CREATE_SAMPLE_METHOD_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_SAMPLE_METHOD_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_SAMPLE_METHOD_CHANGES');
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
        angular.element('#warningSampleMethod').modal('show');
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

export default SampleMethodController;
