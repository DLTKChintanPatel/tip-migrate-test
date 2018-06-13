'use strict';

class tcManageIndentureService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTcManageIndentureList(request) {
        return this.dataService.getTcManageIndentureList(request).then(result => result.data);
    }

    getIndentureGridColumns(lang){
        let columns = [
            {
                dataField: "llPartNumber",
                caption: "Part Number",
                alignment: "center",
            },
            {
                dataField: "llSerialNumber",
                caption: "Serial Number",
                alignment: "center",
            },
            {
                dataField: "llSerialNumber",
                caption: "Serial Number",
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