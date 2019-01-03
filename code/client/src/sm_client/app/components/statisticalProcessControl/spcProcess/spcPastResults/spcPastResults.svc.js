// LINT_TAG 8DB693890CCB4143B1EBD63A228569245C73320F1B9D24D1381610E449D60A86
'use strict';

class SpcPastResultsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCaTypesListForSpc(params) {
        this.dataService.getCaTypesListForSpc(params).then(result => result.data);
    }

    saveCaIdentification(params) {
        this.dataService.saveCaIdentification(params).then(result => result.data);
    }

    getCaRecord(params) {
        this.dataService.getCaRecord(params).then(result => result.data);
    }

    getCaPwAdmin(params) {
        this.dataSErvice.getCaPwAdmin(params).then(result => ersult.data);
    }

    getCaTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new SpcPastResultsService( dataService );
    }
}

SpcPastResultsService.factory.$inject = [ 'dataService' ];
export default SpcPastResultsService;
