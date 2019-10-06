// LINT_TAG E37E08327BDCFBF551A2127DC7E131812E74A014BDB0739DA1197085F2CBFB59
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
