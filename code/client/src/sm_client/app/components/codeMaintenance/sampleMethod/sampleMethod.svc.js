// LINT_TAG BDD4D11544B68F11A3954CCE5C77499ED277770ED6F9043852C2A04B70C0F215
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