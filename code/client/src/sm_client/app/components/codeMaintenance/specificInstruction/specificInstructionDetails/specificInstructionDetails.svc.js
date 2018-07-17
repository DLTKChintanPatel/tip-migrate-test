'use strict';
import $log from 'hlog';

class SpecificInstructionDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.dataService.saveOrUpdateSpecificInstructionData(params).then(result => result.data);
    }

    getSnSetup () {
        return this.dataService.getSnSetup().then( result => result.data );
    }

    static factory(dataService) {
        return new SpecificInstructionDetailsService(dataService);
    }
}

SpecificInstructionDetailsService.factory.$inject = ['dataService'];
export default SpecificInstructionDetailsService;