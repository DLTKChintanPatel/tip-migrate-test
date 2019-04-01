// LINT_TAG 26B85CFC2F0D4E7E5187A73E607E4A9300CDECC0235B203BA81C569A6351C0E5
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
