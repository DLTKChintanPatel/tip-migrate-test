// LINT_TAG 3E9AB415C66E31E4AFBCF54468C1D49C4A1496DC0F84935788FD40AC5FA412AC
'use strict';

class ChTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeCurrentList(params) {
        return this.dataService.getChTypes(params).then(result => result.data);
    }

    getChTypeListCurrentGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'chType',
                caption: lang.CH_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption: lang.ADMINISTRATOR
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new ChTypeListService(dataService);
    }
}

ChTypeListService.factory.$inject = ['dataService'];
export default ChTypeListService;