// LINT_TAG ACFEBCBE121D761866EBB4B2D92A37D645B231172FCC723FA60E4080B3600570
'use strict';

class tmPersonnelMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    listPersonnelMaster( params ) {
        return this.dataService.queryPersonnelMaster(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new tmPersonnelMasterListService( dataService );
    }
}

tmPersonnelMasterListService.factory.$inject = [ 'dataService' ];
export default tmPersonnelMasterListService;
