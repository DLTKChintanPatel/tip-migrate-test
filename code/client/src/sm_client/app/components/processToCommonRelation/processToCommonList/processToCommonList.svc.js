'use strict';
import $log from 'hlog';

class ProcessToCommonListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new ProcessToCommonListService( dataService );
    }
}

ProcessToCommonListService.factory.$inject = [ 'dataService' ];
export default ProcessToCommonListService;