// LINT_TAG AF896529C0FC1066404BCBF9CD09D6026E0416A26061B0A8C6680E754157B66A
'use strict';

class MDCategoryCodeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'categoryDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   lang.APPLIES_TO_CA
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToApq',
                "caption":   lang.APPLIES_TO_APQ
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFme',
                "caption":   lang.APPLIES_TO_FME
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRsk',
                "caption":   lang.APPLIES_TO_RSK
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
        return new MDCategoryCodeListService(dataService);
    }
}

MDCategoryCodeListService.factory.$inject = [ 'dataService' ];

export default MDCategoryCodeListService;
