'use strict';
import $log from 'src/client/hiram-logger.js';
import lodash from 'lodash';


class PartReplacementService {

    constructor(dataService) {
        this.dataservice = dataService;
    }
    
    getSnParameter(qryParms){
        return this.dataService.getSnParameter(qryParms).then(result => result.data);            
    }

    static factory(dataService) {
        return new PartReplacementService(dataService);
    }

}

PartReplacementService.factory.$inject = ['dataService'];
export default PartReplacementService;
