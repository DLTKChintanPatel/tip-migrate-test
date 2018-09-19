'use strict';
import $log from 'hlog';

class defectToFactoryRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new defectToFactoryRelationQueryService(dataService);
    }
}

defectToFactoryRelationQueryService.factory.$inject = ['dataService'];
export default defectToFactoryRelationQueryService;