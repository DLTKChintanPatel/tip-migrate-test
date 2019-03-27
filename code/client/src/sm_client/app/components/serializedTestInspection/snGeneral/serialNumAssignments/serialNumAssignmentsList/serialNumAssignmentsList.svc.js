// LINT_TAG EF72513701075143E6CC08BB6ECAD67C54131011CE0C7E0BF3C36B8C7B641BC3
'use strict';

class serialNumAssignmentsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang, allowSecControlData){
        let columns = [
            {
                alignment: 'center',
                dataField: 'operator',
                caption: lang.OPERATOR
            },
            // {
            //     alignment: 'center',
            //     dataField: 'operatorName',
            //     caption: lang.OPERATOR_NAME
            // },
          
            {
                alignment: 'center',
                dataField: 'serialnum',
                caption: lang.INTERNAL_SERIAL_NUMBER,
            },
            {            
                alignment: 'center',
                dataField: 'assignRevision',
                caption: lang.ASSIGN_REVISION
            },
            {            
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang.MODEL_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'itemType',
                caption: lang.ITEM_TYPE,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.itemType == 'E') ? lang.ENGINEERING : data.itemType == 'M' ? lang.MANUFACTURING : lang.PHANTOM;
                    return cellvalue;
                },
            },
            {            
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {            
                alignment: 'center',
                dataField: 'custSerialNumber',
                caption: lang.CUSTOMER_SERIAL_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'assetId',
                caption: lang.ASSET_ID
            },
            {            
                alignment: 'center',
                dataField: 'salesOrderNum',
                caption: lang.SALES_ORDER_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'assetNumber',
                caption: lang.ASSET_NUMBER
            }
        ];
        if(allowSecControlData == "T"){
            columns.push(  {            
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            })
            columns.push({            
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            })
            columns.push( {            
                alignment: 'center',
                dataField: 'contractLine',
                caption: lang.CONTRACT_LINE
            })
            columns.push({            
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER_NUMBER
            })
            columns.push({            
                alignment: 'center',
                dataField: 'lastOperation',
                caption: lang.LAST_OPERATION
            })
            columns.push({            
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang.LOCATION_CODE
            })
        }
        return columns;
    }

    static factory ( dataService ) {
        return new serialNumAssignmentsListService( dataService );
    }
}

serialNumAssignmentsListService.factory.$inject = [ 'dataService' ];
export default serialNumAssignmentsListService;
