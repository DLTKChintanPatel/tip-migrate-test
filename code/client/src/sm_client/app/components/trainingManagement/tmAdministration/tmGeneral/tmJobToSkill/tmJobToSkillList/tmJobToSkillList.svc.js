// LINT_TAG 20D88797094E2B753373EB46132D85E43EA258E23245762092ADD323568CB2DB
'use strict';

class TmJobToSkillListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'jobCode',
                caption: lang.JOB_CODE
            },
            {
                alignment: 'center',
                dataField: 'jobCodeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new TmJobToSkillListService(dataService);
    }
}

TmJobToSkillListService.factory.$inject = ['dataService'];
export default TmJobToSkillListService;
