// LINT_TAG 155717007B8E5073C4633DE311D7AF96D8E9002C107DC0385CAB5902930C3445
'use strict';
import $log from 'hlog';

class dmEscalationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'dmsn',
            "caption":   lang.DM_NUMBER,
        },
        {
            "alignment": 'center',
            "dataField": 'dmStatus',
            "caption":   lang.STATUS,
        },
        {
            "alignment": 'center',
            "dataField": 'nextEscDate',
            "caption":   lang.DATE_NEXT_ESC_DUE,
            "dataType":  'date'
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
            "caption":   lang.DATE_REVISED,
            "dataType":  'date'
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
        return new dmEscalationListService(dataService);
    }
}

dmEscalationListService.factory.$inject = [ 'dataService' ];
export default dmEscalationListService;