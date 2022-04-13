// LINT_TAG B828C1793431C62762F7A5CD8CCA5C6F2FB0992EDD33882A678EEE0BDAD1177A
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
