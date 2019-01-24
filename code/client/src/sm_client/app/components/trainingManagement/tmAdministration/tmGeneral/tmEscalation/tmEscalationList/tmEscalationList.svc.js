// LINT_TAG 63DAE3E6602215A91EE8677F18C8188C1F267312FA560C39003591F17D676BF5
'use strict';

class TmEscalationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.SKILL_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.LOGIN_ID
            },
            {
                alignment: 'center',
                dataField: 'nextEscDateValue',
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
        return new TmEscalationListService(dataService);
    }
}

TmEscalationListService.factory.$inject = ['dataService'];
export default TmEscalationListService;
