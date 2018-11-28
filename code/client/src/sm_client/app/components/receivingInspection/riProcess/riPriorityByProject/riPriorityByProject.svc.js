// LINT_TAG 9F848FF356F8CAD5AE53ED6720ABB0C38CB1A3C7E7FDBAC4462DBC0A6CDAD21D
'use strict';

class RiPriorityByProjectService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiPriorityByProjectRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateRiPriorityByProject(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByProjectService( dataService );
    }
}

RiPriorityByProjectService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectService;