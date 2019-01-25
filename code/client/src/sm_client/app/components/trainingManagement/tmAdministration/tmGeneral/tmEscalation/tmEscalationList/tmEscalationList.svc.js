// LINT_TAG 699536612874C048842ED00F65A1E9BF2EAF9F2D7EEACD3DCF7B1B923697CFE5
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
