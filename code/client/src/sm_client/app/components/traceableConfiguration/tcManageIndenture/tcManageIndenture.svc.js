// LINT_TAG 66C0CB2786CD05BA42BB675603EE36845A8B80FB660AFA8074C82C4BBE2F761C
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