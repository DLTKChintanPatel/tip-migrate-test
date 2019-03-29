// LINT_TAG 956338A7B20B61BAE92441BA4AAF3612A7B31027B6E820B0FF7C0448FBD9F508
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
                dataType: 'date',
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
