// LINT_TAG 192F3935EB518EFBD6A3C7FD609449063539DA56CDECFD45F75691AC378E96DE
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class DepartmentController extends ComponentController {
    constructor(name, departmentService, dataService, $state, departmentDomain, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = departmentDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.departmentService = departmentService;
        this.vari = this.dataService.returnLanguage();
        console.log("Department:", this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        // if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
        //     this.domain.viewOnly = false;
        // } else {
        //     this.domain.viewOnly = true;
        // }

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
        let accessType = this.userData.menuAccessMap.ACfrmGDepartments330.accessType;
        if(accessType == 'E') {
            this.readOnly = false;
        } else {
            this.readOnly = true;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentDepartmentGridResults && this.domain.currentDepartmentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentDepartmentGridResults && this.domain.currentDepartmentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentDepartmentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentDepartmentGridResults && this.domain.currentDepartmentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentDepartmentGridResults && this.domain.currentDepartmentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentDepartmentGridResults.length - 1;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('DEPARTMENT_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element("#cmWarningDelete").modal('show');
    }

    reactivateSelectedRecord() {
        let params = {
            departmentRecord: {
                ...this.domain.currentSelectedRecord,
                appliesToDmViewer: this.domain.currentSelectedRecord.appliesToDmViewer ? 'T' : 'F',
                rstatus: 'A'
            },
            isNew: false
        };

        this.departmentService.deleteOrReactivateDepartmentRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningDepartment').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            departmentRecord: {
                ...this.domain.currentSelectedRecord,
                appliesToDmViewer: this.domain.currentSelectedRecord.appliesToDmViewer ? 'T' : 'F',
                rstatus: 'I'
            },
            isNew: false
        };

        this.departmentService.deleteOrReactivateDepartmentRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningDepartment').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentDepartmentGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(departmentRecord => !angular.equals(departmentRecord,this.domain.currentSelectedRecord));
        if (this.domain.currentDepartmentGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentDepartmentGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_DEPARTMENT_RECORD');
    }

    createNewDepartment() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.department.departmentformview');
        this.segmentScope.$broadcast('CREATE_DEPARTMENT_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_DEPARTMENT_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_DEPARTMENT_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if( this.domain.recordEdited ) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        angular.element('#warningDepartment').modal('show');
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
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

}

export default DepartmentController;
