// LINT_TAG 564EE0AF122017D285921AC9B166416F7D66E8CFFCEE7E216C1D4BDBFB46895E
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