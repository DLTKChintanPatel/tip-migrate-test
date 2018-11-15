// LINT_TAG B7EA4D2A25C3A6FB8B8B57173EFCF6C331C319FD8BF4FC50DAD6FF5F9CFAD254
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

			
