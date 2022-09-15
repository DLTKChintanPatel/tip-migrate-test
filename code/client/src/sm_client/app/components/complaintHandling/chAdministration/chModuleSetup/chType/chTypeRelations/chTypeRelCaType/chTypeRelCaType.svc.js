// LINT_TAG 30BC76E104E2171452AC9F6955ECF516AFD4329F4A976A3F8F29BF7F431DDB8D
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
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.CA_TYPE,
                "lookup":    {
                    "dataSource": caTypeLookUpData
                }
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new ChTypeRelCaTypeService(dataService);
    }
}

ChTypeRelCaTypeService.factory.$inject = [ 'dataService' ];
export default ChTypeRelCaTypeService;