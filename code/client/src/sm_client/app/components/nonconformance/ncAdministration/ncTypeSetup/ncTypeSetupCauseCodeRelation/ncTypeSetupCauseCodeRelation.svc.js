// LINT_TAG A8C7D473C0598D8D3597A2AE180A2ED052F0A549F1EEFA31A74F3331E68EA4CD
'use strict';
import $log from 'hlog';

class ncTypeSetupCauseCodeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeToCauseCodeList(request){
        return this.dataService.getNcTypeToCauseCodeList( request ).then( result => result.data );
    }

    createUpdateDeleteNcTypeToCauseCodeList(request){
        return this.dataService.createUpdateDeleteNcTypeToCauseCodeList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new ncTypeSetupCauseCodeRelationService(dataService);
    }
}

ncTypeSetupCauseCodeRelationService.factory.$inject = ['dataService'];
export default ncTypeSetupCauseCodeRelationService;