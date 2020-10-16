// LINT_TAG 24ACF5808A4D3D4DD86FA954BBC3C9EC953C89F5404EA01C223AF50DE2EEC40F
'use strict';
import $log from 'hlog';
import RecordLockController from '../recordLock.controller';

class RecordLockFormViewController extends RecordLockController {
    constructor(recordLockFormViewService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("recordLockFormView", recordLockFormViewService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.recordLockFormViewService = recordLockFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        let self = this;
        this.changeRecordTo(this.domain.currentSelectedRecord);

        $scope.$on('RECORD_LOCK_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_RECORD_LOCK_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('DELETE_RECORD_LOCK_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_RECORD_LOCK_CHANGES', (event) => {
            this.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    saveData() {
        let params = {
            "recordLock": {
                ...this.record,
                "recordLocked":     this.record.recordLockedValue == true ? 'T' : 'F',
                "lockedForOffline": this.record.lockedForOfflineValue == true ? 'T' : 'F',
            }
        };

        this.recordLockFormViewService.saveOrUpdateRecordLock(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.recordLock) {
                let recordLock = data.recordLock;
                recordLock.lockDateValue = this.dateToFrmtDateDetailed(recordLock.lockDate);
                recordLock.recordLockedValue = recordLock.recordLocked == 'T' ? true : false;
                recordLock.lockedForOfflineValue = recordLock.lockedForOffline == 'T' ? true : false;

                let index = this.domain.originalGridData.findIndex(row => row.GLockFilePk == recordLock.GLockFilePk);
                if (index != -1) {
                    this.domain.originalGridData[index] = recordLock;
                }

                index = this.domain.currentRecordLockGridResults.findIndex(row => row.GLockFilePk == recordLock.GLockFilePk);
                if (index != -1) {
                    this.domain.currentRecordLockGridResults[index] = recordLock;
                }

                this.domain.currentSelectedRecord = recordLock;
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearDomainFlags();
            }
        });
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
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default RecordLockFormViewController;
