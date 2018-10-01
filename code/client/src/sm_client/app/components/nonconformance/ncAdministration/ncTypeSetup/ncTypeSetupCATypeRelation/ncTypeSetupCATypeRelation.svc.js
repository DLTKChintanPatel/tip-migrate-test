'use strict';
import $log from 'hlog';

class ncTypeSetupCATypeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeCaRelation (params) {
        return this.dataService.getNcTypeCaRelation( params ).then( result => result.data );
    }

    getNcTypeSetupCaTypeRelationGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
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