// LINT_TAG C9BDAAEDDA17D1B31A2618B10907A59F7CA7298719AE57DE467FA9F45A77D799
'use strict';
import $log from 'hlog';
import RecordLockController from '../recordLock.controller'

class RecordLockFormViewController extends RecordLockController {
    constructor(recordLockFormViewService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, $location, $timeout) {
        super("recordLockFormView",recordLockFormViewService, dataService, $state, recordLockDomain, $stateParams, $q, $scope)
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

    saveData(){
        let params = {
            recordLock: {
                ...this.record,
                recordLocked: this.record.recordLockedValue == true ? 'T' : 'F',
                lockedForOffline: this.record.lockedForOfflineValue == true ? 'T' : 'F',
            }
        };

        this.recordLockFormViewService.saveOrUpdateRecordLock(params).then(data => {
            if(data.message){
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element("#recordLockFormViewWarningModal").modal("show");
            } else if (data.recordLock){
                let recordLock = data.recordLock;
                recordLock.lockDateValue = this.dateToFrmtDateDetailed(recordLock.lockDate);
                recordLock.recordLockedValue = recordLock.recordLocked == 'T' ? true : false;
                recordLock.lockedForOfflineValue = recordLock.lockedForOffline == 'T' ? true : false;

                let index = this.domain.originalGridData.findIndex(row => row.GLockFilePk == recordLock.GLockFilePk);
                if(index != -1) {
                    this.domain.originalGridData[index] = recordLock;
                }

                index = this.domain.currentRecordLockGridResults.findIndex(row => row.GLockFilePk == recordLock.GLockFilePk);
                if(index != -1) {
                    this.domain.currentRecordLockGridResults[index] = recordLock;
                }

                this.domain.currentSelectedRecord = recordLock;
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearDomainFlags();
            }
        })
    }
}

export default RecordLockFormViewController;
