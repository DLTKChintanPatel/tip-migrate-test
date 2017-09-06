'use strict';
import $log from 'hlog';

class sourceResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.SERIAL_NUMBERS
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.VARIABLE_ACTUAL
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.PASS_FAIL
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.TARGET
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.SAMPLE_QTY
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.PASS_QTY
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.FAIL_QTY
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.STATUS
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.DEFECT_CODE
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.ROW_ORDER
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.PIECES
            }
        ];
        return columns;
    }  

      static factory(dataService) {
        return new sourceResultsService(dataService);
    }
}

sourceResultsService.factory.$inject = ['dataService'];
export default sourceResultsService;
