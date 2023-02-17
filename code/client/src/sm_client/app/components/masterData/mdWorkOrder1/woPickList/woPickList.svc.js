'use strict';

class woPickListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getWoPickList(request){
        return this.dataService.getWoPickList(request).then(result => result.data);
    }
    
    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'picklistSeqNo',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'component',
                caption: lang.COMPONENT
            },
            {
                alignment: 'center',
                dataField: 'componentDesc',
                caption: lang.COMPONENT_DESC
            },
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            },
            {
                alignment: 'center',
                dataField: 'operation',
                caption: lang.OPERATION
            },
            {
                alignment: 'center',
                dataField: 'floorStockCode',
                caption: lang.FLOOR_STOCK_CODE
            },
            {
                alignment: 'center',
                dataField: 'stockLocation',
                caption: lang.STOCK_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'qtyRequired',
                caption: lang.REQ_QTY
            },
            {
                alignment: 'center',
                dataField: 'qtyIssued',
                caption: lang.ISSUED_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'batchLotCode',
                caption: lang.BATCH_LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE
            },
            {
                alignment: 'center',
                dataField: 'receiverNumber',
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: "date",
                caption: lang.REVISED_DATE
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE
            },
            {
                alignment: 'center',
                dataField: 'lowerWorkOrder',
                caption: lang.LOWER_LEVEL_WORK_ORDER
            }
       ];
       return columns;
   }


    

    static factory ( dataService ) {
        return new woPickListService( dataService );
    }
}

woPickListService.factory.$inject = [ 'dataService' ];
export default woPickListService;
