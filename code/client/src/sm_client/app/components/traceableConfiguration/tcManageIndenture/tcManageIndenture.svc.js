// LINT_TAG 8F8164F2E7D4EAA31868DED471A82C4EBDE0DF7F1F4BDCB4B93EE83A6A29017C
'use strict';

class tcManageIndentureService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTraceableIndenturedLists(request){
        return this.dataService.getTraceableIndenturedLists( request ).then( result => result.data );
    }

    getMemoText(request){
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getIndentureGridColumns(lang){
        let columns = [
            {
                dataField: "partNumber",
                caption: "Part Number",
                alignment: "center",
            },
            {
                dataField: "serialNumber",
                caption: "Serial Number",
                alignment: "center",
            },
            {
                dataField: "partDesc",
                caption: "Part Description",
                alignment: "center",
            },
            {
                dataField: "dateModified",
                caption: "Date Revised",
                dataType : 'date',
                alignment: "center",
            },
            {
                dataField: "receiverNumber",
                caption: "Lower Level Receiver Number",
                alignment: "center",
            },
            {
                dataField: "lotCode",
                caption: "Lower Level Lot Code",
                alignment: "center",
            },
            {
                dataField: "workOrder",
                caption: "Work Order",
                alignment: "center",
            },
        ]
        return columns;
    }

    static factory ( dataService ) {
        return new tcManageIndentureService( dataService );
    }
}

tcManageIndentureService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureService;