// LINT_TAG D424ACFD29BE160F0343B0F1C396DC847F57F2A35A87A705EE95C237E61FE571
'use strict';
import $log from 'hlog';

class ncTypeSetupDefectCodeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeToDefectCodeList(request){
        return this.dataService.getNcTypeToDefectCodeList( request ).then( result => result.data );
    }

    createUpdateDeleteNcTypeToDefectCodeList(request){
        return this.dataService.createUpdateDeleteNcTypeToDefectCodeList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new ncTypeSetupDefectCodeRelationService(dataService);
    }
}

ncTypeSetupDefectCodeRelationService.factory.$inject = ['dataService'];
export default ncTypeSetupDefectCodeRelationService;