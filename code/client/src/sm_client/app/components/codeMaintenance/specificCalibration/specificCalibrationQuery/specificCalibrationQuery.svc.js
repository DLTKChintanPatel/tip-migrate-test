// LINT_TAG 759813A9DF60DD6D6869F5F72D2B9CB4FDB4C23E7A8D329BA515DC4C8E665AAA
'use strict';
import $log from 'hlog';

class SpecificCalibrationQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSpecificCalibrationList(params){
        return this.dataService.getSpecificCalibrationList(params).then(result => result.data);
    }
    

    static factory (dataService) {
        return new SpecificCalibrationQueryService(dataService);
    }
}

SpecificCalibrationQueryService.factory.$inject = ['dataService'];
export default SpecificCalibrationQueryService;

			
