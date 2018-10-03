// LINT_TAG A92D1A48C356374F3C4B001A271C0B3EAF6556A04EC9B2EAAC5FA4A1C5AEBE8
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