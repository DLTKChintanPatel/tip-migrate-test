// LINT_TAG 748CD6A0DEDAF89ADCC531838FEE923F9B91FD8DDC4E208D0E6DA779E9E95BC4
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