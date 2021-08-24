// LINT_TAG 10E8173EBBA680834E43F3E8660F25AD96C6950DD8A4535265B3C9594411FD0F
'use strict';

class ChangeDispositionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveUpdateChangeDisposition(params) {
        return this.dataService.saveUpdateChangeDisposition(params).then(data => data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChangeDispositionService( dataService );
    }
}

ChangeDispositionService.factory.$inject = [ 'dataService' ];
export default ChangeDispositionService;