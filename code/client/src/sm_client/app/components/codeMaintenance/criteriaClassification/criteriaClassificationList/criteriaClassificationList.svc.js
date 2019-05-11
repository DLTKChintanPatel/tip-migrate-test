// LINT_TAG AED2FC1AC82F89697CB69F1E02F0A8C887B9B32763E8C4D5375607FAF4F2364C
'use strict';

class CriteriaClassificationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'classification',
                caption: lang.CLASSIFICATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'classCriticalityCode',
                caption: lang.CRITICALITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType : 'date'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'RStatus',
                caption: lang.CRITERIA_STATUS
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new CriteriaClassificationListService(dataService);
    }
}

CriteriaClassificationListService.factory.$inject = ['dataService'];
export default CriteriaClassificationListService;
