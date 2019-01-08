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
