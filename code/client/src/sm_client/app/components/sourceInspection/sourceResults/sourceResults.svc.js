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
                dataField: '',
                caption: lang.SUPPLIER_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.SITE_CODE
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.STATUS
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.SOURCE_INSPECTION_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.PO_NUMBER
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.PO_LINE
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.ASSIGNED_TO
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.STARTED_BY
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.INSPECTED_BY
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.VARIOUS_QTY_COL
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.DATES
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
