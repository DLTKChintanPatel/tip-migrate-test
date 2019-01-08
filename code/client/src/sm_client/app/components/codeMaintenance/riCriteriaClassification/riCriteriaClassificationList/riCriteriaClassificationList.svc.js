// LINT_TAG F40DDFEA406AA568DA7068FF16C305679E0006353707954DA22D23C384E43ED9
'use strict';

class RiCriteriaClassificationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.CLASSIFICATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.CRITICALITY_CODE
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
        return new RiCriteriaClassificationListService(dataService);
    }
}

RiCriteriaClassificationListService.factory.$inject = ['dataService'];
export default RiCriteriaClassificationListService;