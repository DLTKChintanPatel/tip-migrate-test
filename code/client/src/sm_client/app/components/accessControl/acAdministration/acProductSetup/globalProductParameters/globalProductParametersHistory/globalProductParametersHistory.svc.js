// LINT_TAG 17EF4E6B5A3660A68D40A54505BEE28466C31E4995C4E2C6C4C880DCCBFE0EDD
'use strict';
//import $log from 'hlog';

class globalProductParametersHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getGSetupHist() {
        return this.dataService.getGSetupHist().then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'gsetupSn',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new globalProductParametersHistoryService(dataService);
    }
}

globalProductParametersHistoryService.factory.$inject = [ 'dataService' ];
export default globalProductParametersHistoryService;