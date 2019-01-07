// LINT_TAG BB142A719D58FA5B6F4902ED810962DA57439C161C9447D22E185EC244F18313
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