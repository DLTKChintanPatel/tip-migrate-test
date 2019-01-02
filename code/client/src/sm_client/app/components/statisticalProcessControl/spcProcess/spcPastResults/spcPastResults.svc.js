// LINT_TAG 4DA11D9BD5BECB5E612BC9FCB864C15E764F1A3E1D1BA9F3E7E2EFA5D93921C7
'use strict';

class SpcPastResultsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCaTypesListForSpc(params) {
        this.dataService.getCaTypesListForSpc(params).then(result => result.data);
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
