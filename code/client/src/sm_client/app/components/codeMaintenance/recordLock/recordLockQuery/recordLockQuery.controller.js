// LINT_TAG C6D54535CF3D78BCB71B1F681E24AF9E6CEAFA8450C9A02F4B6478C6B2744AFD
'use strict';
import $log from 'hlog';
import moment from 'moment';
import RecordLockController from '../recordLock.controller'

class RecordLockQueryController extends RecordLockController {
    constructor(recordLockQueryService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, $location, $timeout) {
        super("recordLockQuery", recordLockQueryService, dataService, $state, recordLockDomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.recordLockQueryService = recordLockQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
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

        let lockDateTo = angular.copy(this.domain.queryData.lockDateTo);
        let lockDateFrom = angular.copy(this.domain.queryData.lockDateFrom);

        if(lockDateFrom && !lockDateTo) {
            lockDateTo = lockDateFrom;
        } else if(!lockDateFrom && lockDateTo) {
            lockDateFrom = lockDateTo
        }

        lockDateTo = lockDateTo ? moment(new Date(lockDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

        let params = {
            lockSn: this.domain.queryData.lockSn,
            lockBy: this.domain.queryData.lockBy,
            lockDateFrom: lockDateFrom,
            lockDateTo: lockDateTo,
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

    dateChanged(dateField) {
        if(this.domain.queryData.lockDateFrom  && this.domain.queryData.lockDateTo && this.domain.queryData.lockDateFrom  > this.domain.queryData.lockDateTo) {
            this.domain.queryData[dateField] = null;
            this.warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            angular.element("#recordLockQueryWarningModal").modal("show");
        }
    }

}

export default RecordLockQueryController;
