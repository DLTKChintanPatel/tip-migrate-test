// LINT_TAG 373A53ED3F02496EB747CD62D314820AA29CCFA1552B9A1176BB9C339467D45D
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