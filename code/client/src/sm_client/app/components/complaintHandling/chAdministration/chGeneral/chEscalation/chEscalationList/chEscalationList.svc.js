// LINT_TAG 9E0E98D85CA99A6A36A1C61735A5D896AB81FCC4C08097AA7B7055E4FEA0FB06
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
