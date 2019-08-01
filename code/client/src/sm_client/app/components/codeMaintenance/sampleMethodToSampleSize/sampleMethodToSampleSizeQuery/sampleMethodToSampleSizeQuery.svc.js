// LINT_TAG A47909B7664F5BAEC133313E1553779A86240ED9960A28B59CB1159E4C94327A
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

