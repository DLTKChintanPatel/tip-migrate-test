// LINT_TAG 473352AC46D0E810F0337DB88FC23117E03D657948E2F40B324DADBC139060B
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
                "alignment":    'center',
                "dataField":    'type',
                "caption":      lang.CA_TYPE,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'typeDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new ncTypeSetupCATypeRelationService(dataService);
    }
}

ncTypeSetupCATypeRelationService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupCATypeRelationService;