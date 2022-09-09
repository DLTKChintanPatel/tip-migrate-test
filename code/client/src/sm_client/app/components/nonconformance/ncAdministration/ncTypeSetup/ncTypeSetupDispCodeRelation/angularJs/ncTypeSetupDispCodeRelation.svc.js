// LINT_TAG F93FA714689E0EF9B645B1FD9D06689ABAF2F99DFF1B6E7B190B0E8783376F49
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