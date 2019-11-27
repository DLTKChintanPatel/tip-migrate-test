// LINT_TAG 2CCF0785A4D770534F3C86167711EE2CD4F6E70E5C0FA17343A538A80C56F4C
'use strict';

class caCategoryListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'caCategory',
                "caption":   lang.CA_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caCategoryDesc',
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

    static factory ( dataService ) {
        return new caCategoryListService( dataService );
    }
}

caCategoryListService.factory.$inject = [ 'dataService' ];
export default caCategoryListService;
