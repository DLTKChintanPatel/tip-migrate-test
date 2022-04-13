// LINT_TAG 8892DB8FEFE968654702101186347D04A27B7BE6472E9A4B8E3DEE113EE2F323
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
