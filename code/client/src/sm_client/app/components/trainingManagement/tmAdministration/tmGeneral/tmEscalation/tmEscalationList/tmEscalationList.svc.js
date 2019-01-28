// LINT_TAG 5ABC8011B22D05440954B4FE265A2EE46D8AAE4F740B102C496AA113D895FD21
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
