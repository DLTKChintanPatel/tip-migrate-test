// LINT_TAG C23E7BB7E96E707B75CA5254C9C4A6A631523F53EEDD145C1CF4CBEA49F11788
'use strict';

class SupplierStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIntegratedInterfaceInformation(params) {
        return this.dataService.getInterFaceProfile(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierStatusService( dataService );
    }
}

SupplierStatusService.factory.$inject = [ 'dataService' ];
export default SupplierStatusService;
