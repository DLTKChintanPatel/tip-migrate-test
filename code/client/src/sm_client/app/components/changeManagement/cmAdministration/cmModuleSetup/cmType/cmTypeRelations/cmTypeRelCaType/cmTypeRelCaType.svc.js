// LINT_TAG 57CE3AB03A520BAF900BB989337825782EE1B015528F1E301A1E8BAD6F9B94B4
'use strict';

class CmTypeRelCaTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCATypeList(params) {
        return this.dataService.getCaTypeCurrentList(params).then(result => result.data);
    }

    getCmTypeToCaTypeList(params) {
        return this.dataService.getCmTypeToCaTypeList(params).then(result => result.data);
    }

    saveUpdateCmTypeToCaType(params) {
        return this.dataService.saveUpdateCmTypeToCaType(params).then(result => result.data);
    }

    deleteCmTypeToCaType(params) {
        return this.dataService.deleteCmTypeToCaType(params).then(result => result.data);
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
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":    'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass": '   readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new CmTypeRelCaTypeService(dataService);
    }
}

CmTypeRelCaTypeService.factory.$inject = ['dataService'];
export default CmTypeRelCaTypeService;