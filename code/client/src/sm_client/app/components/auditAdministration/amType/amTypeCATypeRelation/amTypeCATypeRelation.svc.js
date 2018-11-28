// LINT_TAG A1F818DFDEC06DB83AD351841A3E333BA49384BA00BB79E96CC27D1143F4D315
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