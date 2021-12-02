// LINT_TAG 3C0006F75BBBC91EB15588B66F515A9BD2F52D683418506032F32CFFC571DB6B
'use strict';
import $log from 'hlog';

class cmEscalationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'cmnumber',
                "caption":   lang.CM_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'cmStatus',
                "caption":   lang.STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_ESC_DUE,
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang.LAST_ESC_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "caption":   lang.DATE_REVISED,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new cmEscalationListService(dataService);
    }
}

cmEscalationListService.factory.$inject = [ 'dataService' ];
export default cmEscalationListService;