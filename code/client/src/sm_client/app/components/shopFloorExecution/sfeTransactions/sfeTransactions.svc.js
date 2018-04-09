'use strict';
import $log from 'hlog';

class sfeTransactionsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'sequenceNumber',
                caption: lang.SEQUENCE_NUMBER
            },
        ]
    }
    
    static factory(dataService) {
        return new sfeTransactionsService(dataService);
    }
}

sfeTransactionsService.factory.$inject = ['dataService'];
export default sfeTransactionsService;