// LINT_TAG 65F0DCC0A7BA74B9BCB989987C9222DDB46AB1851D0013C0F5E8FA5FE3AD7256
'use strict';

class AmTypeCATypeRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmTypeCATypeRelationGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'caType',
                caption: lang.CA_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    getAmTypeToCaTypeList(params) {
        return this.dataService.getAmTypeToCaTypeList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AmTypeCATypeRelationService(dataService);
    }
}

AmTypeCATypeRelationService.factory.$inject = ['dataService'];
export default AmTypeCATypeRelationService;