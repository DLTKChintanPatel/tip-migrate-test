// LINT_TAG 41C68EBE7EAE0F0FDB3E328C9836DFD8943B63FDAFF43B8D355DF369FCDF9BCC
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class RecordLockController extends ComponentController {
    constructor(name, recordLockService, dataService, $state, recordLockDomain, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = recordLockDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.recordLockService = recordLockService;
        this.vari = this.dataService.returnLanguage();
        console.log("RecordLock:", this);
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

        if(!this.$state.previousState.name.includes("app.codemaintenance.recordlock")){
            this.domain.clear();
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentRecordLockGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentRecordLockGridResults.length - 1;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('RECORD_LOCK_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        // this.warningMessage = 'Delete Record?';
        // angular.element("#recordLockWarningDeleteModal").modal('show');
    }

    reactivateSelectedRecord() {
        // let params = {
        //     recordLockRecord: {
        //         ...this.domain.currentSelectedRecord,
        //         appliesToDmViewer: this.domain.currentSelectedRecord ? 'T' : 'F',
        //         rstatus: 'A'
        //     },
        //     isNew: false
        // };

        // this.recordLockService.deleteOrReactivateRecordLockRecord(params).then(data => {
        //     if (data.message) {

        //     } else {
        //         this.removeFromGrid();
        //     }
        // });
    }

    deleteSelectedRecord() {
        // let params = {
        //     recordLockRecord: {
        //         ...this.domain.currentSelectedRecord,
        //         appliesToDmViewer: this.domain.currentSelectedRecord ? 'T' : 'F',
        //         rstatus: 'A'
        //     },
        //     isNew: false
        // };

        // this.recordLockService.deleteOrReactivateRecordLockRecord(params).then(data => {
        //     if (data.message) {

        //     } else {
        //         this.removeFromGrid();
        //     }
        // });
    }

    removeFromGrid() {
        // this.domain.currentRecordLockGridResults.splice(this.domain.currentRecordIndex, 1);
        // this.domain.originalGridData = this.domain.originalGridData.filter(departmentRecord => !angular.equals(departmentRecord,this.domain.currentSelectedRecord));
        // if (this.domain.currentRecordLockGridResults.length == 0) {
        //     this.domain.currentRecordIndex = 0;
        //     this.domain.currentSelectedRecord = null;
        // } else if (this.domain.currentRecordIndex == this.domain.currentRecordLockGridResults.length) {
        //     this.domain.currentRecordIndex--;
        //     this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        // } else {
        //     this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        // }
        // this.Scope.$broadcast('DELETE_RECORD_LOCK_RECORD');
    }

    createNewRecordLock() {
        // this.domain.recordEdited = true;
        // this.domain.newRecord = true;
        // this.domain.saveDataDisable = false;
        // this.$state.go('app.codemaintenance.department.departmentformview');
        // this.Scope.$broadcast('CREATE_RECORD_LOCK_RECORD');
    }

    cancelChanges() {
        // this.clearDomainFlags();
        // this.Scope.$broadcast('CANCEL_RECORD_LOCK_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        // this.Scope.$broadcast('SAVE_RECORD_LOCK_CHANGES');
    }

    recordIsEdited() {
        // this.domain.recordEdited = true;
        // this.domain.saveDataDisable = false;
    }
    
    checkNavigationValidity() {
        // if (this.domain.newRecord || this.domain.recordEdited) {
        //     this.openSaveCancelWarningModal();
        //     return true;
        // }
        return false;
    }

    openSaveCancelWarningModal() {
        // this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        // angular.element('#warningDepartment').modal('show');
    }

    tabNavigation(tab) {
        if (this.checkNavigationValidity()) return;

        if (tab == 'query') {
            this.$state.go('app.codemaintenance.recordlock.recordlockquery');
        } else if (tab == 'list') {
            this.$state.go('app.codemaintenance.recordlock.recordlocklist');
        } else if (tab == 'form') {
            this.$state.go('app.codemaintenance.recordlock.recordlockformview');
        }
    }

}

export default RecordLockController;
