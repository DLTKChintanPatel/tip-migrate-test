// LINT_TAG 31B88A80866753608B3D0B0A8E39DC41A20A2F38729CF128FBC841D562924C33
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