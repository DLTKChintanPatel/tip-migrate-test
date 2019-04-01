// LINT_TAG 5C37B941A4229C5752439562E1BA578E1140C021C33F363B9F2897C0D4318D63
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
                dataType : 'date',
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
