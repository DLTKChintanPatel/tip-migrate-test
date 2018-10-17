// LINT_TAG 8969AB04A4BF1417BBADB443DD609A62CF4A5B155D9A5699E6473CA5AC0B36E8
'use strict';
import $log from 'hlog';
import RecordLockController from '../recordLock.controller'

class RecordLockQueryController extends RecordLockController {
    constructor(recordLockQueryService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, $location, $timeout) {
        super("recordLockQuery", recordLockQueryService, dataService, $state, recordLockDomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.recordLockQueryService = recordLockQueryService;
        this.parentScope = $scope.$parent.$parent.vm;

        angular.element("#record-lock-date-locked").daterangepicker({
            opens: 'center',
            autoUpdateInput: false
        }, (start, end, label) => {
            this.domain.queryData.lockDateFrom = start.toDate();
            this.domain.queryData.lockDateTo = end.toDate();
        });
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            recordLocked: true,
            includeChild: false
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            lockSn: this.domain.queryData.lockSn,
            lockBy: this.domain.queryData.lockBy,
            lockDateFrom: this.domain.queryData.lockDateFrom,
            lockDateTo: this.domain.queryData.lockDateTo,
            moduleCode: this.domain.queryData.moduleCode,
            recordLocked: this.domain.queryData.recordLocked == null ? null : (this.domain.queryData.recordLocked ? 'T' : 'F'),
            lockedForOffline: this.domain.queryData.lockedForOffline == null ? null : (this.domain.queryData.lockedForOffline ? 'T' : 'F'),
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.includeChild
        };

        this.recordLockQueryService.getRecordLockQueryResult( params ).then( data => {
                $log.info( 'recordLockList: ', data );
                if ( data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.recordLockList.map(row => {
                        row.lockDateValue = this.dateToFrmtDateDetailed(row.lockDate);
                        row.recordLockedValue = row.recordLocked == 'T' ? true : false;
                        row.lockedForOfflineValue = row.lockedForOffline == 'T' ? true : false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.recordlock.recordlocklist');
                }
            } );
    }
  
}

export default RecordLockQueryController;
