'use strict';
import $log from 'hlog';

class sourceResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
         let columns = [
            {   
                allowEditing: false,
                cssClass: 'readonly',        
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE
            }, 
            {   
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: '',
                caption: lang.SERIAL_NUMBERS
            }, 
            {   
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: '',
                caption: lang.VARIABLE_ACTUAL
            }, 
            {   
                allowEditing: true,
                alignment: 'center',
                dataField: 'pfCode',
                caption: lang.PASS_FAIL,
                cellTemplate: function (container, options) {
                        container.addClass('tip-blue-background');
                        container[0].innerText = "";
                }
            },
            {   
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: '',
                caption: lang.TARGET
            },
            {   
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: '',
                caption: lang.SAMPLE_QTY
            },
            {   
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: '',
                caption: lang.PASS_QTY
            },
            {   
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: '',
                caption: lang.FAIL_QTY
            },
            {   
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'dfltCritStatus',
                caption: lang.STATUS
            },
            {   
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: '',
                caption: lang.DEFECT_CODE
            },
            {   
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: '',
                caption: lang.ROW_ORDER
            },
            {   
                allowEditing: false,
                cssClass: 'readonly',            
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
