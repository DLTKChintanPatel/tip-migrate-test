// LINT_TAG 284C8390F3E77B7BB8177E93C5412C663D552D65D91B4A3C5BE35E2AD83B5387
'use strict';

class ncTypeSetupCATypeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeCaRelation (params) {
        return this.dataService.getNcTypeCaRelation( params ).then( result => result.data );
    }

    updateNcTypeCaRelation (params) {
        return this.dataService.updateNcTypeCaRelation( params ).then( result => result.data );
    }

    getNcTypeSetupCaTypeRelationGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE,
                "allowEditing": true,
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION,
                "allowEditing": false,
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new ncTypeSetupCATypeRelationService(dataService);
    }
}

ncTypeSetupCATypeRelationService.factory.$inject = ['dataService'];
export default ncTypeSetupCATypeRelationService;