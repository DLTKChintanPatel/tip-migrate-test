// LINT_TAG F93FA714689E0EF9B645B1FD9D06689ABAF2F99DFF1B6E7B190B0E8783376F49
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