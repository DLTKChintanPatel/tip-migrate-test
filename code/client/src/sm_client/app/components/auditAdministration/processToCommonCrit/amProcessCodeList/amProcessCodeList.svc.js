// LINT_TAG FD276AE33901F27FD0945563D027812B528EE07E10519D43A89D7C254741E563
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

			
