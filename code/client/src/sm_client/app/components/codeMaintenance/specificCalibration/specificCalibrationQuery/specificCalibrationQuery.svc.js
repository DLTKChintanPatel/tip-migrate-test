'use strict';
import $log from 'hlog';

<<<<<<< HEAD
class CommodityToCommonQueryService
=======
class SpecificCalibrationQueryService
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityList(params){
        return this.dataService.getCommodityList(params).then(result => result.data);
    }
    

    static factory (dataService) {
<<<<<<< HEAD
        return new CommodityToCommonQueryService(dataService);
    }
}

CommodityToCommonQueryService.factory.$inject = ['dataService'];
export default CommodityToCommonQueryService;
=======
        return new SpecificCalibrationQueryService(dataService);
    }
}

SpecificCalibrationQueryService.factory.$inject = ['dataService'];
export default SpecificCalibrationQueryService;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1

			
