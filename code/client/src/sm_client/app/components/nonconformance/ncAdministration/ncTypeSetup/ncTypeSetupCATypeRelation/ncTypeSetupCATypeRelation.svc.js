// LINT_TAG 3A273CAF5CB91AD3CA60C6FB30F2982771B5FF231C8D50549A1E2A689F449F31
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