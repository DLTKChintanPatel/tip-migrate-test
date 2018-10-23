// LINT_TAG E3CC8D9FEFB9D77DD15C9F182326B1AEDD503E2459D324419F760D4EBB232EF2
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

        // TODO: Shawon - 10/11/2018 - Need to identify how to remove this code
        angular.element("#record-lock-date-locked").on('apply.daterangepicker', function(ev, picker) {
            $(this).val(picker.startDate.format('MM/DD/YYYY') + ' - ' + picker.endDate.format('MM/DD/YYYY'));
        });
    }

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            recordLocked: true,
            includeChild: false
        };

        // TODO: Shawon - 10/11/2018 - Need to identify how to remove this code
        angular.element("#record-lock-date-locked").on('apply.daterangepicker', function(ev, picker) {
            $(this).val('');
        });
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
