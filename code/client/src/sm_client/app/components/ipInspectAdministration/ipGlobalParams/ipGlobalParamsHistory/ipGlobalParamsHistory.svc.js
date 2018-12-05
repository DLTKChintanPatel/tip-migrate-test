// LINT_TAG 209D78322F01880B9C07BFE5782AD4BB2E2C0C219E15E5072DC076D449FC2E91
'use strict';

class ipGlobalParamsHistoryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIpGlobalParamsHistoryList(request){
        return this.dataService.getIpGlobalParamsHistoryList(request).then(result => result.data);
    }

    getIpSetupHistoryListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'ipsetupSn',
                caption: lang.REVISION
            },
            {            
                alignment: 'center',
                dataField: 'revisionDate',
                caption: lang.DATE_MODIFIED,
                calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.revisionDate)

            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.BUSINESS_UNIT
            }, 
        ];

        return columns
    }

    static factory ( dataService ) {
        return new ipGlobalParamsHistoryService( dataService );
    }
}

ipGlobalParamsHistoryService.factory.$inject = [ 'dataService' ];
export default ipGlobalParamsHistoryService;
