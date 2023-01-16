// LINT_TAG FB2A571C8D2C520B201600817D8A01557F3242A8D6DF80199B028B4DBB48A3A4
'use strict';

class ipGlobalParamsHistoryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIpGlobalParamsHistoryList(request) {
        return this.dataService.getIpGlobalParamsHistoryList(request).then(result => result.data);
    }

    getIpSetupHistoryListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ipsetupSn',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "caption":   lang.DATE_MODIFIED,
                "dataType":  'datetime'
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
        ];

        return columns;
    }

    static factory ( dataService ) {
        return new ipGlobalParamsHistoryService( dataService );
    }
}

ipGlobalParamsHistoryService.factory.$inject = [ 'dataService' ];
export default ipGlobalParamsHistoryService;
