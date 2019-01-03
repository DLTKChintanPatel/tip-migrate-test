// LINT_TAG C235D932F8B51435ACBA51C3ADE5DD5A4E092C76FA4D96C2F809B5DCD789027F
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
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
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
