// LINT_TAG 22FB7BB3B75997356110E80184FD9A1E9371C6BB35AE3D0401903069ABBC911D
'use strict';
import $log from 'hlog';

class dmEscalationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                "alignment": 'center',
                "dataField": 'dmsn',
                "caption": lang.DM_NUMBER,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dmStatus',
                "caption": lang.STATUS,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "caption": lang.DATE_NEXT_ESC_DUE,
                "cssClass": 'readonly',
                "dataType" : 'date'
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption": lang.LAST_ESC_ID,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang.REVISED_BY,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang.DATE_REVISED,
                "cssClass": 'readonly',
                "dataType" : 'date'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang.BUSINESS_UNIT,
                "cssClass": 'readonly'
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new dmEscalationListService(dataService);
    }
}

dmEscalationListService.factory.$inject = ['dataService'];
export default dmEscalationListService;