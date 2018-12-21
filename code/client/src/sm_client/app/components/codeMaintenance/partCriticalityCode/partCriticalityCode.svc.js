// LINT_TAG C8A8B645CCAE431DDE4AF1ABE5D7A883DE0DCA7A32278F0BB56CE8882F95CBF4
'use strict';

class PartCriticalityCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivatePartCriticality(params) {
        return this.dataService.deleteOrReactivatePartCriticality(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartCriticalityCodeService( dataService );
    }
}

PartCriticalityCodeService.factory.$inject = [ 'dataService' ];
export default PartCriticalityCodeService;