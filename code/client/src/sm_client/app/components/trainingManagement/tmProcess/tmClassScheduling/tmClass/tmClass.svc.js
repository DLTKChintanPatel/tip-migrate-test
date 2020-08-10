// LINT_TAG A19ADAB1890B2FE2CC10D1B2006E772C6E8CC2B507357F5A2846BDD2799EC057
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

    static factory ( dataService ) {
        return new tmClassService( dataService );
    }
}

tmClassService.factory.$inject = [ 'dataService' ];
export default tmClassService;
