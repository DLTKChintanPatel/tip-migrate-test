// LINT_TAG C477761938F9855515DEB5EF75DB415E3FD22CC974A0BE9693AA5BDC33372124
'use strict';

class tmPersonnelMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new tmPersonnelMasterListService( dataService );
    }
}

tmPersonnelMasterListService.factory.$inject = [ 'dataService' ];
export default tmPersonnelMasterListService;
