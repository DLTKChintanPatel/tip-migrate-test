// LINT_TAG 6AD8BE6BFC833810C81C5446AE7E4643A9109A29A2EA87A2BFA79C52B09063B6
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