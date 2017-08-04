'use strict';
import $log from 'hlog';

class sourceListService {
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
                caption: lang.RISN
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
                caption: lang.DATE_SOURCE_INSERTED
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.DATE_COMPLETED
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.LOT_QUANTITY
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.QUANTITY_OPEN
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.QUANTITY_ACCEPTED
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.QUANTITY_DESTROYED_IN_TEST
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.LOCATION_CODE
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.WAREHOUSE
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.PART_REVISION
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.COMMODITY_CODE
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.SERIALIZED_RECEIPT
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.REINSPECTION
            },
        ];
        return columns;
    }  

      static factory(dataService) {
        return new sourceListService(dataService);
    }
}

sourceListService.factory.$inject = ['dataService'];
export default sourceListService;
