// LINT_TAG 6D71EF12CFE632591B872A046733BA8A21E2BF475D90D1495886256434A322FD
'use strict';
import $log from 'hlog';

class apqEscalationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'apqnumber',
                "caption":   lang.APQ_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'apqStatus',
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
                "dataType":  'date',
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
        return new apqEscalationListService(dataService);
    }
}

apqEscalationListService.factory.$inject = [ 'dataService' ];
export default apqEscalationListService;