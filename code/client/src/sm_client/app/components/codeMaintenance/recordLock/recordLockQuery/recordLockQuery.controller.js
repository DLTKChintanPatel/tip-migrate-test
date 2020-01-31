// LINT_TAG 97A2DE5312848BEDF2AFFCBFD938E4C1F2AE3E9AF025F49895B7F9B7B60C5D04
'use strict';
import $log from 'hlog';
import moment from 'moment';
import RecordLockController from '../recordLock.controller';

class RecordLockQueryController extends RecordLockController {
    constructor(recordLockQueryService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("recordLockQuery", recordLockQueryService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = recordLockDomain;
        this.recordLockQueryService = recordLockQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "recordLocked": true,
            "includeChild": false
        };
    }

    queryData() {
        $log.info( 'queryData' );

        let lockDateTo = angular.copy(this.domain.queryData.lockDateTo);
        let lockDateFrom = angular.copy(this.domain.queryData.lockDateFrom);

        if (lockDateFrom && !lockDateTo) {
            lockDateTo = lockDateFrom;
        } else if (!lockDateFrom && lockDateTo) {
            lockDateFrom = lockDateTo;
        }

        lockDateTo = lockDateTo ? moment(new Date(lockDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

        let params = {
            "lockSn":           this.domain.queryData.lockSn,
            "lockBy":           this.domain.queryData.lockBy,
            "lockDateFrom":     lockDateFrom,
            "lockDateTo":       lockDateTo,
            "moduleCode":       this.domain.queryData.moduleCode,
            "recordLocked":     this.domain.queryData.recordLocked == null ? null : (this.domain.queryData.recordLocked ? 'T' : 'F'),
            "lockedForOffline": this.domain.queryData.lockedForOffline == null ? null : (this.domain.queryData.lockedForOffline ? 'T' : 'F'),
            "businessUnit":     this.userData.businessUnit,
            "includeChildBU":   this.domain.queryData.includeChild
        };

        this.recordLockQueryService.getRecordLockQueryResult( params ).then( data => {
            $log.info( 'recordLockList: ', data );
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        if (this.domain.queryData.lockDateFrom  && this.domain.queryData.lockDateTo && this.domain.queryData.lockDateFrom  > this.domain.queryData.lockDateTo) {
            this.domain.queryData[dateField] = null;
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }
}

export default RecordLockQueryController;
