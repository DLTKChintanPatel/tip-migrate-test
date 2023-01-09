// LINT_TAG A81290887C6E9E4E65E0D7AD3F320D07B07F266840077854B5B87F70A37BF660
'use strict';

class AmTypeCATypeRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmTypeCATypeRelationGridColumns(lang, caTypeLookupData) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.CA_TYPE,
                "lookup":    {
                    "dataSource": caTypeLookupData.types
                }
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "allowEditing": false,
                "caption":      lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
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

AmTypeCATypeRelationService.factory.$inject = [ 'dataService' ];
export default AmTypeCATypeRelationService;