// LINT_TAG 3036F8C3F309D25FFEB2EC8BA5C64F627FEA5DC392D82177D0AD5D614891AFEB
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