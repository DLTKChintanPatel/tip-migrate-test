// LINT_TAG 7E6D3399E4443E8ADABDB38D422856072E0FCECEF295DFB3D3E5005C07721E99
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
