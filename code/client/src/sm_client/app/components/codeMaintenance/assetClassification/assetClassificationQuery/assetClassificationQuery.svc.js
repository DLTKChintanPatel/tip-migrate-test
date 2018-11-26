// LINT_TAG BF329263B32117F9E6D12B13CB0537D8BD044857E282B8E2B22300654682EDF3
'use strict';

class assetClassificationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetClassificationQueryService( dataService );
    }
}

assetClassificationQueryService.factory.$inject = [ 'dataService' ];
export default assetClassificationQueryService;
