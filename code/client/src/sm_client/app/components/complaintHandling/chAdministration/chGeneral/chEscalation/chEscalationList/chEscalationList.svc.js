// LINT_TAG E2AF4AFACD0F537BF15F4D74885F2FEB71144F07CDB72EFFCCD59921E3105837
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
