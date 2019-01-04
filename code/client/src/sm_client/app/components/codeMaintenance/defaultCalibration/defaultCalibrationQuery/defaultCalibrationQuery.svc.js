'use strict';
import $log from 'hlog';

class defaultCalibrationQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getDefaultCalibrationList(params){
        return this.dataService.getDefaultCalibrationList(params).then(result => result.data);
    }
    

    static factory (dataService) {
        return new DefaultCalibrationQueryService(dataService);
    }
}

DefaultCalibrationQueryService.factory.$inject = ['dataService'];
export default DefaultCalibrationQueryService;

			
