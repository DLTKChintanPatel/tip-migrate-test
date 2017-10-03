'use strict';
import $log from 'hlog';

class sourceResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
         let columns = [
            {   
                id: 'critCode',
                allowEditing: false,
                cssClass: 'readonly',        
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE
            }, 
            {   
                id: 'critDesc',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION
            }, 
            {   
                id: 'serialNumber',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBERS
            }, 
            {   
                id: '',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: '',
                caption: lang.VARIABLE_ACTUAL
            }, 
            {   
                id: '',
                alignment: 'center',
                dataField: 'pfCode',
                caption: lang.PASS_FAIL,
                // cellTemplate: function (container, options) {
                //         container.addClass('tip-blue-background');
                //         //container[0].innerText = "";
                // }
            },
            {   
                id: '',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'target',
                caption: lang.TARGET
            },
            {   
                id: '',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'sampleSize',
                caption: lang.SAMPLE_QTY
            },
            {   
                id: '',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'measurePassQty',
                caption: lang.PASS_QTY,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measurePassQty;
                    if (options.data.measurePassQty > 0) {
                        container.css('background-color', '#01FF33');
                    }
                }
            },
            {   
                id: '',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'measureFailQty',
                caption: lang.FAIL_QTY,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measureFailQty;
                    if (options.data.measureFailQty > 0) {
                        container.css('background-color', 'red');
                    }
                }
            },
            {   
                id: '',          
                alignment: 'center',
                dataField: 'dfltCritStatus',
                caption: lang.STATUS,
            },
            {   
                id: 'defectCode',           
                alignment: 'center',
                dataField: 'defectCode',
                // cellTemplate: (container, options) => {  //Hide for non complete row  #32371
                //     let o = options.data;
                //     if (!this.allowCriteriaValidationFromOperationStatus(options.data.operationStatus) || (((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && angular.isNumber(o.measure))) && (o.measureFailQty > 0))) {
                //         container[0].innerText = options.data.defectCode;
                //     }
                // },  
                caption: lang.DEFECT_CODE
            },
            {   
                id: 'rowOrder',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'rowOrder',
                caption: lang.ROW_ORDER
            },
            {   
                id: 'piece',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'piece',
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
