// LINT_TAG 807274843E45A84AD7438F57F4FCB45F1BD5DB8371584ACB4373907A7F2FE55F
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
