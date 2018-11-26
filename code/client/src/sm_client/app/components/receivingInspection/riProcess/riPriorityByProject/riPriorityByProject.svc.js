// LINT_TAG 419AC8A8284566D7F66B36A47A139407A05F1D1EE35D62984103C081C3F500FB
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