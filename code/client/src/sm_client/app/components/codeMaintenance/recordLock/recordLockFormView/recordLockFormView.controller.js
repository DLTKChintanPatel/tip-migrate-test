// LINT_TAG 2F8E98B50C49D4F01FD2EBE17E22BF44D5D3DC34E761AF9688E2884D55BA0E53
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
        
        let newDepartmentRecord = {
            businessUnit: this.userData.businessUnit,
            appliesToDmViewer: false,
        };

        if (this.domain.newRecord) {
            this.changeRecordTo(newDepartmentRecord)
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('RECORD_LOCK_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_RECORD_LOCK_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_RECORD_LOCK_RECORD', function (event, arg) {
            self.changeRecordTo(newRecordLockRecord);
        } );

        $scope.$on('DELETE_RECORD_LOCK_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on('SAVE_RECORD_LOCK_CHANGES', (event) => {
            this.saveData();
        });

        this.refactorRecordLockData();
    }

    refactorRecordLockData() {
        
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }
    
    valueChanged() {
        this.recordIsEdited();
    }

    duplicationCheck(){
        return false;
    }

    saveData(){
        if (this.duplicationCheck()) {
            return;
        }
        let params = {
            recordLockRecord: {
                ...this.domain.currentSelectedRecord,
                lockSn: this.record.lockSn,
                lockValue: this.record.lockValue,
                lockBy: this.record.lockBy,
                lockDate: this.record.lockDate,
                moduleCode: this.record.moduleCode,
                recordLocked: this.record.recordLocked,
                businessUnit: this.record.businessUnit,
                lockedForOffline: this.record.lockedForOffline,

               rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
            },
            isNew: this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.recordLockRecord = {
                ...params.recordLockRecord,
                deptNumber: this.record.deptNumber
            }
        }

        this.recordLockFormViewService.saveOrUpdateRecord(params).then(data => {
            if(data.message){

            } else if (data.recordLockRecord){
                if (!params.isNew) {
                    let recordLockRecord = angular.copy(data.recordLockRecord);
                    recordLockRecord.appliesToDmViewer = (recordLockRecord.appliesToDmViewer == 'T') ? true : false;
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = recordLockRecord;
                    }
                    if (angular.equals(this.domain.currentrecordLockGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentrecordLockGridResults[this.domain.currentRecordIndex] = recordLockRecord;
                    }
                    this.domain.currentSelectedRecord = recordLockRecord;
                    this.record = data.recordLockRecord;
                } else {
                    this.record = data.recordLockRecord;
                    this.domain.currentrecordLockGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(angular.copy(this.record));
                    this.domain.currentSelectedRecord = angular.copy(this.record);
                    this.domain.currentRecordIndex = this.domain.currentrecordLockGridResults.length - 1;
                }
                this.clearDomainFlags();
            }
        })
    }
}

export default RecordLockFormViewController;
