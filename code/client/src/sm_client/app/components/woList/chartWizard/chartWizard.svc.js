'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class ChartWizardService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    

    static factory(dataService) {
        return new ChartWizardService(dataService);
    }
}

ChartWizardService.factory.$inject = ['dataService'];
export default ChartWizardService;
