// LINT_TAG 812A865C7BA6D794B54EC3121192792BD3F8AF7FB72CBE44BB00936F8EB5AFE8
'use strict';

class assetCriticalitycodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetCriticalitycodeFormViewService( dataService );
    }
}

assetCriticalitycodeFormViewService.factory.$inject = [ 'dataService' ];
export default assetCriticalitycodeFormViewService;
