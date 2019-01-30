// LINT_TAG F2DC58495197D42F8DD67D5599D1D8FEB3435F89B434A51826B55F0097CC59AC
'use strict';

class repairOrderQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderQueryService( dataService );
    }
}

repairOrderQueryService.factory.$inject = [ 'dataService' ];
export default repairOrderQueryService;