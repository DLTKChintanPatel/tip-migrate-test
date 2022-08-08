// LINT_TAG CFC2E1ECC4F01ECBEDC6F0AAA8C58401301EE9D2E0B4FE9B44BBE4A0AF35C8E2
'use strict';

class AmTypeCATypeRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmTypeCATypeRelationGridColumns(lang, caTypeLookupData) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'caType',
                caption: lang.CA_TYPE,
                lookup: {
                    dataSource: caTypeLookupData.types
                }
            },
            {
                alignment: 'center',
                dataField: 'description',
                allowEditing: false,
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                allowEditing: false,
                caption: lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "allowEditing": false,
                "caption":      lang.ORIGINATING_BUSINESS_UNIT
            }
        ]
        return columns;
    }

    getAmTypeToCaTypeList(params) {
        return this.dataService.getAmTypeToCaTypeList(params).then(result => result.data);
    }

    getCATypeList(params) {
        return this.dataService.getCaTypeCurrentList(params).then(result => result.data);
    }
    saveAmTypeToCaTypeRel(params) {
        return this.dataService.updateAmTypeToCaType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AmTypeCATypeRelationService(dataService);
    }
}

AmTypeCATypeRelationService.factory.$inject = ['dataService'];
export default AmTypeCATypeRelationService;