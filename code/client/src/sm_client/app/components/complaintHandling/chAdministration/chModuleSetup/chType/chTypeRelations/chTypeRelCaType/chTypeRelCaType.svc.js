// LINT_TAG F0E4DFC007454D15B72E661572C4F4AA0B74C0C5A623D2F00BB3EE704B6E9365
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