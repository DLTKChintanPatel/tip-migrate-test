// LINT_TAG E97BF750ABDCC1E364D48B06A7211784CAC009593CC2DD7A35E46420D6579FE9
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
        this.readOnly = this.userData.menuAccessMap.ACfrmGLockFile326.accessType == 'E' ? false : true;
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
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentRecordLockGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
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
        this.warningMessage = this.vari[0]['DELETE_RECORD'];
        angular.element("#recordLockWarningDeleteModal").modal('show');
    }

    deleteSelectedRecord() {
        let params = {
            recordLock: {
                ...this.domain.currentSelectedRecord
            }
        };

        this.recordLockService.deleteRecordLock(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#recordLockWarningModal").modal('show');
            } else {
                this.removeFromGrid();
                this.Scope.$broadcast('DELETE_DATA');
            }
        });
    }

    removeFromGrid() {
        this.domain.currentRecordLockGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentRecordLockGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentRecordLockGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.Scope.$broadcast('CANCEL_RECORD_LOCK_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_RECORD_LOCK_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.codemaintenance.recordlock.recordlockformview") {
            return false;
        }
        return true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                 if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#recordLockWarningModal').modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default RecordLockController;
