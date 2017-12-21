'use strict';
import $log from 'hlog';

class AmProcessCodeListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    

    getProcessListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'processCode',
                caption: 'Process Code',
            }, 
            {
                alignment: 'center',
                dataField: 'processDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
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

			
