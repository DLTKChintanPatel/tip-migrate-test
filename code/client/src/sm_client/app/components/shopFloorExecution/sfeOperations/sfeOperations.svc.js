'use strict';
import $log from 'hlog';

class sfeOperationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'ncSupplier',
                caption: lang.OPERATION_STATUS
            },
            {            
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.STEP_ORDER
            },  
            {
                alignment: 'center',
                dataField: 'ncNumber',
                caption: lang.STEP_ORDER_DESC
            }, 
            {
                alignment: 'center',
                dataField: 'ncType',
                caption: lang.OPERATION_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.OPERATION_METHOD
            },
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.SUB_STEP_ORDER
            },
            {            
                alignment: 'center',
                dataField: 'ncPartNumber',
                caption: lang.MFG_COMPLETION_QTY
            },
            {            
                alignment: 'center',
                dataField: 'ncDateCreated',
                caption: lang.ACCEPTED_QTY
            },
            {            
                alignment: 'center',
                dataField: 'ncDateClosed',
                caption: lang.SCRAPPED_QTY
            },
            {            
                alignment: 'center',
                dataField: 'ncSummary',
                caption: lang.NCR_QTY
            },
            {            
                alignment: 'center',
                dataField: 'ncPo',
                caption: lang.TOTAL_QTY
            },
            {            
                alignment: 'center',
                dataField: 'ncLn',
                caption: lang.INSPECTION
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.MANUFACTURING
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.OSP
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.REWORK_STEP
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.REWORK_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.DEPARTMENT_CODE
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.WORK_CENTER
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.OPERATION_HOURS
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.ALTERNATE_OPERATION
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.PRIORITY_OVERRIDE_TYPE
            }
        ];
        return columns;
    }

    
    static factory(dataService) {
        return new sfeOperationsService(dataService);
    }
}

sfeOperationsService.factory.$inject = ['dataService'];
export default sfeOperationsService;
