'use strict';
import $log from 'hlog';

class AmProcessQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getProcessListForCommToCommonRel(request){
        return this.dataService.getProcessListForProcessToCommonRel(request).then(result => result.data);
    }


    static factory (dataService) {
        return new AmProcessQueryService(dataService);
    }
}

AmProcessQueryService.factory.$inject = ['dataService'];
export default AmProcessQueryService;

			
