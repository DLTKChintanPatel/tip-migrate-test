// LINT_TAG 65861CD42D8773928B853C5482E5629DD2AA1625A9FC8709206AF5400356E5A1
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

			
