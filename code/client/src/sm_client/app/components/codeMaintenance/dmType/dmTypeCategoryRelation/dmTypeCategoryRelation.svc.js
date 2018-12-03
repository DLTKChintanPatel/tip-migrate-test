// LINT_TAG 56CF7345E5323DDD1F8286128D95147F0EBA0E1E36F8E81EC520F2C24AD9A097
'use strict';

class dmTypeCategoryRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeCaRelation (params) {
        return this.dataService.getNcTypeCaRelation( params ).then( result => result.data );
    }

    updateNcTypeCaRelation (params) {
        return this.dataService.updateNcTypeCaRelation( params ).then( result => result.data );
    }

    getDMTypeCategoryRelationGridColumns ( lang ) {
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
        return new dmTypeCategoryRelationService(dataService);
    }
}

dmTypeCategoryRelationService.factory.$inject = ['dataService'];
export default dmTypeCategoryRelationService;