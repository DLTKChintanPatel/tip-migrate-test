// LINT_TAG 1620A690E4851572D775DB0E3BFFE26AFDB879AE0A80276F7C56B975E16E975A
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