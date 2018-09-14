// LINT_TAG C8C9E0F5A5BEC369CAF730C68639F2C653B355916A217B0664F144473FABDA08
'use strict';

class defectLocationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationQueryService( dataService );
    }
}

defectLocationQueryService.factory.$inject = [ 'dataService' ];
export default defectLocationQueryService;