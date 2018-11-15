// LINT_TAG 73CF59ABED1A7E2B52490B767AF76B90525274B9687503D1831FC09CBD8E289
'use strict';
import $log from 'hlog';

class AmProcessCodeListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    

    getProcessListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE,
            }, 
            {
                alignment: 'center',
                dataField: 'processDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new AmProcessCodeListService(dataService);
    }
}

AmProcessCodeListService.factory.$inject = ['dataService'];
export default AmProcessCodeListService;

			
