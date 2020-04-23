// LINT_TAG 4A0EF17EFB6B72075A24638BE0BB020ADFE1403DC6D5225E246ACADCEB67053C
'use strict';

class RecordLockListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'lockSn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lockValue',
                "caption":   lang.LOCK_VALUE
            },
            {
                "alignment": 'center',
                "dataField": 'lockBy',
                "caption":   lang.LOCKED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'lockDateValue',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_LOCKED
            },
            {
                "alignment": 'center',
                "dataField": 'moduleCode',
                "caption":   lang.MODULE
            },
            {
                "alignment": 'center',
                "dataField": 'recordLocked',
                "caption":   lang.LOCK_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'lockedForOffline',
                "caption":   lang.LOCKED_FOR_OFFLINE
            },

        ];
        return columns;
    }

    unlockRecordLocks(params) {
        return this.dataService.unlockRecordLocks(params).then(result => result.data);
    }

    static factory(dataService) {
        return new RecordLockListService(dataService);
    }
}

RecordLockListService.factory.$inject = [ 'dataService' ];
export default RecordLockListService;
