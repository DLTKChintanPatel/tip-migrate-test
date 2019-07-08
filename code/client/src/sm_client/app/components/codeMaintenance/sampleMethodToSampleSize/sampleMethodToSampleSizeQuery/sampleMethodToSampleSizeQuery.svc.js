// LINT_TAG C726FF7C8502818BE6ECDD4A4F7E6130A5241112E10FCF42CA9E9C965DC8F26C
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

