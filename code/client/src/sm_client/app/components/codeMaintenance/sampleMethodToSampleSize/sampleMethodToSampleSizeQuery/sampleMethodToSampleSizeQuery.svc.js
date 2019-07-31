// LINT_TAG F29559C560754A4B97813C4C6FEE2AD772E88F29B03867A4DF035FEBF76A8243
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

