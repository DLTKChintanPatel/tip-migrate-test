// LINT_TAG 37B5626490BBF9F9AFC31D0457BE9261C3E793B22B72E713A8730580B155C535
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