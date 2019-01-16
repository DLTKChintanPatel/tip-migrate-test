// LINT_TAG 5E65EFAE8D92C2F42D7DFCE06B6FBCEFC24863DEEF6573B0D5D932923CF85911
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