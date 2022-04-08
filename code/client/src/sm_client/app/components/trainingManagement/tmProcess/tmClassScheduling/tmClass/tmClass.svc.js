// LINT_TAG 568BF9E9E4DBD19867F7100043451B254F8BCDE00602BF476FFB14FD98C611A0
'use strict';

class tmClassService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    applyUpdatePersonnelToSkillRelationRecords(params) {
        return this.dataService.applyUpdatePersonnelToSkillRelationRecords(params).then(result => result.data);
    }

    getPersonnelIdDeptNum( request ) {
        return this.dataService.getPersonnelIdDeptNum( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new tmClassService( dataService );
    }
}

tmClassService.factory.$inject = [ 'dataService' ];
export default tmClassService;
