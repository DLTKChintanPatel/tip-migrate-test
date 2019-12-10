// LINT_TAG 4EE9F769D44ADDE253766776A1AA46FF22B5ED1EB391E29243426E206B721FD1
'use strict';

class SampleAdjustDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveSampleAdjustDetail(params) {
        params.autoLevel = params.autoLevel.toUpperCase();
        return this.dataService.saveSampleAdjustDetail(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new SampleAdjustDetailService( dataService );
    }
}

SampleAdjustDetailService.factory.$inject = [ 'dataService' ];
export default SampleAdjustDetailService;