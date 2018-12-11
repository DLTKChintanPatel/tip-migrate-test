'use strict';
import $log from 'hlog';

class SpecificCalibrationQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityList(params){
        return this.dataService.getCommodityList(params).then(result => result.data);
    }
    

    static factory (dataService) {
        return new SpecificCalibrationQueryService(dataService);
    }
}

SpecificCalibrationQueryService.factory.$inject = ['dataService'];
export default SpecificCalibrationQueryService;

			
