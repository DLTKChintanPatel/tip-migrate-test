// LINT_TAG 59F277BB25E699DEDC76EC7CD76D75F2209DE5BA591768A39BDE2C5B457764A8
'use strict';

class assetStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetStatusFormViewService( dataService );
    }
}

assetStatusFormViewService.factory.$inject = [ 'dataService' ];
export default assetStatusFormViewService;
