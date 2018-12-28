// LINT_TAG C7C80BB257E086827748831F52E9B403719BACB346E63567D598CBB446CD12A5
'use strict';

class assetRepairFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetRepairFormViewService( dataService );
    }
}

assetRepairFormViewService.factory.$inject = [ 'dataService' ];
export default assetRepairFormViewService;
