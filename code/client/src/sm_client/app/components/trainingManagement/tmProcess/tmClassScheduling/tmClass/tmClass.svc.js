// LINT_TAG 4073B72CA74A89D039D0F64F592C7C7D5614BFF8425D69876D5ED3524B11BAE3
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
