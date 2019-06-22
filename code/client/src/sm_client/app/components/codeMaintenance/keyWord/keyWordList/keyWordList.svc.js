// LINT_TAG DBC627DD8B73D9B7937A715822BDDAE86A45EEC1F0FD48D5D47C6306313025B0
'use strict';

class KeywordListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'keyword',
                caption: lang.KEYWORD_CODE
            },
            
            {
                alignment: 'center',
                dataField: 'appliesToDmViewer',
                caption: lang.ALLOW_KEYWOTD_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS
            },
            {
                alignment: 'center',
                dataField: 'appliesToDm',
                caption: lang.APPLIES_TO_DM
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToDmViewer',
            //     caption: lang.ALLOW_DEPARTMENT_NUMBER_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS_WHEN_THE_USER_IS_NOT_LOGGED_IN
            // }
        ]
        return columns;
    }

    static factory(dataService) {
        return new KeywordListService(dataService);
    }
}

KeywordListService.factory.$inject = ['dataService'];
export default KeywordListService;
