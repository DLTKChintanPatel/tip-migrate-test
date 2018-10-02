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