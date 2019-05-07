// LINT_TAG AB9D14E3933DEA8C8EF9611EDEDA6F3B68AD3C231D0D4EE14F16E7D90A035143
'use strict';

class DmEvaluationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    static factory(dataService) {
        return new DmEvaluationService(dataService);
    }
}

DmEvaluationService.factory.$inject = [ 'dataService' ];
export default DmEvaluationService;