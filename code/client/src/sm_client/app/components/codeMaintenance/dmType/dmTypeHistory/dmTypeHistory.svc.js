// LINT_TAG 9C83801C2D853223FE9D97B6B77E748604F58E095DDE7C59A46FD17745598A66
'use strict';
import $log from 'hlog';

class dmTypeHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    dmTypeHistoryList(request){
        return this.dataService.dmTypeHistoryList(request).then(result => result.data);
    }

    getDMTypeHistoryListGridColumns(lang){
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new dmTypeHistoryService(dataService);
    }
}

dmTypeHistoryService.factory.$inject = ['dataService'];
export default dmTypeHistoryService;