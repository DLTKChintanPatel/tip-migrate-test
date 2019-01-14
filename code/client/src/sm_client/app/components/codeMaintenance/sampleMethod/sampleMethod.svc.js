// LINT_TAG 7E2B4C604ABA0814378162319A71018F73A3768FCB7074D624CDA624635BF1AA
'use strict';

class SampleMethodService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateSampleMethod(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new SampleMethodService( dataService );
    }
}

SampleMethodService.factory.$inject = [ 'dataService' ];
export default SampleMethodService;