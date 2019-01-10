// LINT_TAG 98529EE4CB5ECFB1796C09BB926E455A5F0C7FB77A8644BD6527E39BFFAC0C44
'use strict';

class SampleMethodService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return new Promise((resolve, reject) => {
            resolve({
                sampleMethodRecord: params.sampleMethod
            });
        });
        // return this.dataService.saveOrUpdateSampleMethod(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new SampleMethodService( dataService );
    }
}

SampleMethodService.factory.$inject = [ 'dataService' ];
export default SampleMethodService;