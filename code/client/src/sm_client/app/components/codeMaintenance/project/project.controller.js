// LINT_TAG 74CF0896F31C9AEBCE30BCD7AD15004BBA3C765591CB8AE9621630407BB51527
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class ProjectController extends ComponentController {
    constructor(name, projectService, dataService, $state, projectDomain, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = projectDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.projectService = projectService;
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

        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess("MDfrmProject953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap["MDfrmProject953"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentProjectGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentProjectGridResults.length - 1;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('PROJECT_RECORD_CHANGED');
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
        return this.domain.saveDataDisable && this.domain.currentProjectGridResults.length && this.domain.currentRecordIndex != this.domain.currentProjectGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentProjectGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element("#cmWarningDelete").modal('show');
    }

    reactivateSelectedRecord() {
        this.deleteSelectedRecord(true);
    }

    deleteSelectedRecord(reactivate) {
        let params = {
            "contract": {
                ...this.domain.currentSelectedRecord,
                "appliesToFracas": this.domain.currentSelectedRecord.appliesToFracas == true ? 'T' : 'F',
                "useProjMrbAppr":  this.domain.currentSelectedRecord.useProjMrbAppr == true ? 'T' : 'F',
                "rStatus":         reactivate ? 'A' : 'I',
            },
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
        };

        this.projectService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningProject').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentProjectGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentProjectGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentProjectGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_PROJECT_RECORD');
    }

    createNewProject() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.project.projectformview');
        this.segmentScope.$broadcast('CREATE_PROJECT_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_PROJECT_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_PROJECT_CHANGES');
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
        angular.element('#warningProject').modal('show');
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

export default ProjectController;
