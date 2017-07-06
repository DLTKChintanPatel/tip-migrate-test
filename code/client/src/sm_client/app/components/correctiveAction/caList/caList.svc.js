'use strict';
import $log from 'hlog';

class caListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.SITE_CODE
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.BUSSINESS_UNIT
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.TYPE
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.CA_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: '',
                caption: lang.STATUS
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.DATE_CREATED
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.DATE_RESPONSE_DUE
            },
            {            
                alignment: 'center',
                dataField: '',
                caption: lang.CA_SUMMARY
            }
        ];
        return columns;
    }


      static factory(dataService) {
        return new caListService(dataService);
    }
}

caListService.factory.$inject = ['dataService'];
export default caListService;
