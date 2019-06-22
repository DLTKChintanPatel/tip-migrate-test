// LINT_TAG 57CE3AB03A520BAF900BB989337825782EE1B015528F1E301A1E8BAD6F9B94B4
'use strict';

class ChTypeRelCaTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCATypeList(params) {
        return this.dataService.getCaTypeCurrentList(params).then(result => result.data);
    }

    getChTypeToCaTypeList(params) {
        return this.dataService.getChTypeToCaTypeList(params).then(result => result.data);
    }

    saveUpdateChTypeToCaType(params) {
        return this.dataService.saveUpdateChTypeToCaType(params).then(result => result.data);
    }

    deleteChTypeToCaType(params) {
        return this.dataService.deleteChTypeToCaType(params).then(result => result.data);
    }

    getGridColumns(lang, caTypeLookUpData) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'caType',
                caption: lang.CA_TYPE,
                lookup: {
                    dataSource: caTypeLookUpData
                }
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false,
                cssClass: 'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new ChTypeRelCaTypeService(dataService);
    }
}

ChTypeRelCaTypeService.factory.$inject = ['dataService'];
export default ChTypeRelCaTypeService;