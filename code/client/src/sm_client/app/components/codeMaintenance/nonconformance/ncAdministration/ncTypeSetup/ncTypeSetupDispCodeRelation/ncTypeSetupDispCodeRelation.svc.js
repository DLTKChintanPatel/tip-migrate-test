// LINT_TAG A86FDC83F1F5029F39FA081D0882F6032C2F4DC092977DB9E1658A8D7CCCAC2A
'use strict';
import $log from 'hlog';

class ncTypeSetupDispCodeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeToDispositionCodeList(request){
        return this.dataService.getNcTypeToDispositionCodeList( request ).then( result => result.data );
    }

    createUpdateDeleteNcTypeToDispCodeList(request){
        return this.dataService.createUpdateDeleteNcTypeToDispCodeList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new ncTypeSetupDispCodeRelationService(dataService);
    }
}

ncTypeSetupDispCodeRelationService.factory.$inject = ['dataService'];
export default ncTypeSetupDispCodeRelationService;