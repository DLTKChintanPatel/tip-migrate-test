// LINT_TAG 2615B0B56969D06895CF07448DD2418CC195B72D5AC08C4F2AAC7269416B1D61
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
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CmTypeRelCaTypeService(dataService);
    }
}

CmTypeRelCaTypeService.factory.$inject = ['dataService'];
export default CmTypeRelCaTypeService;