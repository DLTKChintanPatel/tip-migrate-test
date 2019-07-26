// LINT_TAG EDC7D3477B5B4690633A94BD981CCF88A9B49AB9862DCEA7131076C77B69BD24
'use strict';
import $log from 'hlog';

class SampleMethodToSampleSizeQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getFullSampleMethodListForCodeMaintenance(params) {
        return this.dataService.getFullSampleMethodListForCodeMaintenance(params).then(result => result.data);
    }

    static factory (dataService) {
        return new SampleMethodToSampleSizeQueryService(dataService);
    }
}

SampleMethodToSampleSizeQueryService.factory.$inject = [ 'dataService' ];
export default SampleMethodToSampleSizeQueryService;

