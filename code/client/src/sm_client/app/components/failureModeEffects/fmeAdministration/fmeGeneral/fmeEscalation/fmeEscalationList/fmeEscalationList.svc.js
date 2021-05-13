// LINT_TAG 8E0D1C5B3BAD60BFA40AAE7562E6512F234143188DE7C04C0529D8B93112CF5D
'use strict';
import $log from 'hlog';

class fmeEscalationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'fmenumber',
                "caption":   lang.FME_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'fmeStatus',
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
        return new fmeEscalationListService(dataService);
    }
}

fmeEscalationListService.factory.$inject = [ 'dataService' ];
export default fmeEscalationListService;