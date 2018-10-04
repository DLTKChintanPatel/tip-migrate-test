// LINT_TAG D07BA6F87EF74F98E8EBA9A959FD13EBF527A8368D0E36B51190782E366F4C45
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