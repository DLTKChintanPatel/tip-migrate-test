// LINT_TAG DF9632FE305B8C3A3E1A6F1EA9A1F482D56F62A5C5CA45C942DAC29E85A186C8
'use strict';

class tmTrainingTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingTypeQueryService( dataService );
    }
}

tmTrainingTypeQueryService.factory.$inject = [ 'dataService' ];
export default tmTrainingTypeQueryService;