'use strict';
import $log from 'hlog';

class defectToFactoryRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new defectToFactoryRelationListService(dataService);
    }
}

defectToFactoryRelationListService.factory.$inject = ['dataService'];
export default defectToFactoryRelationListService;