// LINT_TAG 25FBD15528837F9C52632A1EA4B6EC0560C248B2F54809F1450C415FA7B27AC6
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

			
