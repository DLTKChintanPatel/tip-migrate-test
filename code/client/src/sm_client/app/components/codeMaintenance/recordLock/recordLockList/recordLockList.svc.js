// LINT_TAG 8FE9A5AFBE7168C890145E23CB113BC738532ED9A3B487C6ABC5323FD2B181BD
'use strict';

class RecordLockListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'lockSn',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lockValue',
                caption: lang.LOCK_VALUE
            },
            {
                alignment: 'center',
                dataField: 'lockBy',
                caption: lang.LOCKED_BY
            },
            {
                alignment: 'center',
                dataField: 'lockDateValue',
                caption: lang.DATE_LOCKED
            },
            {
                alignment: 'center',
                dataField: 'moduleCode',
                caption: lang.MODULE
            },
            {
                alignment: 'center',
                dataField: 'recordLocked',
                caption: lang.LOCK_STATUS
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'lockedForOffline',
                caption: lang.LOCKED_FOR_OFFLINE
            },

        ]
        return columns;
    }

    unlockRecordLocks(params) {
        return this.dataService.unlockRecordLocks(params).then(result => result.data);
    }

    static factory(dataService) {
        return new RecordLockListService(dataService);
    }
}

RecordLockListService.factory.$inject = ['dataService'];
export default RecordLockListService;
