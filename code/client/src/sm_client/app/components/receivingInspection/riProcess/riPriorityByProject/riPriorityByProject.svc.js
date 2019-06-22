// LINT_TAG 3E4F222CE524BE2938159E591237C52D85A246611D37B9CDA747074357B482C9
'use strict';

class RiPriorityByProjectService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteRiPriority(params) {
        return this.dataService.deleteRiPriority(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByProjectService( dataService );
    }
}

RiPriorityByProjectService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectService;