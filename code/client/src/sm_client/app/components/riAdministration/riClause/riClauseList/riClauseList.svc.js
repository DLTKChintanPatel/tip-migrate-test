// LINT_TAG E3974320670DA6C67528E4D83A49037591F1DA75DE68118730BC57EE97DB49EF
'use strict';

class RiClauseListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'clauseCode',
                "caption":   lang.CLAUSE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'clauseDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new RiClauseListService(dataService);
    }
}

RiClauseListService.factory.$inject = [ 'dataService' ];
export default RiClauseListService;
