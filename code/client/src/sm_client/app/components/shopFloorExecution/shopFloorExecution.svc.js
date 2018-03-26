'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class ShopFloorExecutionService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    validateUserSkillLevelForOperation(request){
        return this.dataService.validateUserSkillLevelForOperation(request).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ShopFloorExecutionService(dataService);
    }
}

ShopFloorExecutionService.factory.$inject = ['dataService'];
export default ShopFloorExecutionService;
