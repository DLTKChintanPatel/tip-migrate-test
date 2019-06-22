// LINT_TAG F59987434C3A95BD517E7BF5AFB53C7120764FD4755585A0C99B68E8118DD979
'use strict';

class SpcPastResultsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCaTypesListForSpc(params) {
        return this.dataService.getCaTypesListForSpc(params).then(result => result.data);
    }

    saveCaIdentification(params) {
        return this.dataService.saveCaIdentification(params).then(result => result.data);
    }

    getCaRecord(params) {
        return this.dataService.getCaRecord(params).then(result => result.data);
    }

    getCaPwAdmin(params) {
        return this.dataService.getCaPwAdmin(params).then(result => result.data);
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
