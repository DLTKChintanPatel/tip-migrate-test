// LINT_TAG 11EC17AD72BA7781F7E2706E85EDCA06FF34E6C00A2C50E62114633983EF0ABA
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
