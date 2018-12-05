// LINT_TAG EA7BB46CAD5B755F0D093F17BBE4B626D3F611D5BF4CB710FDCDF65826F81F6A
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
