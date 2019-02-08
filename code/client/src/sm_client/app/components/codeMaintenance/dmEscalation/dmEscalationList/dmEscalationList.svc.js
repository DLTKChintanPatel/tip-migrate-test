// LINT_TAG 3DC4DA966C0735B44C4D22AD70CE7FC85C7BFCF369DF9404E2E66989F07F9E6C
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
                "cssClass": 'readonly'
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
                "cssClass": 'readonly'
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