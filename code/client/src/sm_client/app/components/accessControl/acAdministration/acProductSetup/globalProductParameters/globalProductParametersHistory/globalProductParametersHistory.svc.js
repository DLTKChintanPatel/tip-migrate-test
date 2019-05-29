// LINT_TAG 30141CE8A9F8CC5EF2949F7A53B5C3CF5F353FBA5F9B4C31D2D55ED9713565EB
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