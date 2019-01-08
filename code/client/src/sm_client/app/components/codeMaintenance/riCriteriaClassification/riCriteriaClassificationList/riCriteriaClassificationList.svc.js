// LINT_TAG 4D5D11B11797A73F6CD93DF3E419386C199E51F12ECC74B4EBE5E8B4842D3C50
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