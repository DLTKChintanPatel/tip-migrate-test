// LINT_TAG 12F080F407E76D264E404B5DFD2B56BC7E08D817EE2D49DC7BECB879A8AE20D3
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
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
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
