// LINT_TAG 6F73A900AB220B555A8D142428789A13694B37EEAE7744D162D6356A68010C34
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
                dataType : 'datetime'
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
