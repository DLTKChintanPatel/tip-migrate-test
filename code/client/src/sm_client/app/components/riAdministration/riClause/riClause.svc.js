// LINT_TAG 89D4E1BEAD7DC5921D86855443E4799288FE4EBF274354D5955C8146BC05A08A
'use strict';

class RiClauseService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiClauseRecord(params) {
        return new Promise((resolve, reject) => {
            resolve({});
        });
        // return this.dataService.saveOrUpdateRiClause(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiClauseService( dataService );
    }
}

RiClauseService.factory.$inject = [ 'dataService' ];
export default RiClauseService;