// LINT_TAG BBA1D6B5365C59113AECFC2609380B06EC36BBE11B8E64AB8BD28B0FD85BB9AC
'use strict';

class ChEscalationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'chnumber',
                caption: lang.CH_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'chStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'nextEscDate',
                caption: lang.DATE_NEXT_ESCALATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'lastEscLoginid',
                caption: lang.LAST_ESCALATION_ID
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new ChEscalationListService(dataService);
    }
}

ChEscalationListService.factory.$inject = ['dataService'];
export default ChEscalationListService;
